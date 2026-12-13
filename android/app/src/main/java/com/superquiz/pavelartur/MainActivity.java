package com.superquiz.pavelartur;

import android.app.Activity;
import android.media.MediaPlayer;
import android.net.Uri;
import android.os.Bundle;
import android.speech.tts.TextToSpeech;
import android.webkit.JavascriptInterface;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import androidx.webkit.WebViewAssetLoader;
import java.io.File;
import java.io.FileOutputStream;
import java.io.InputStream;
import java.net.HttpURLConnection;
import java.net.URL;
import java.net.URLEncoder;
import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.util.Locale;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import java.util.concurrent.atomic.AtomicInteger;

public class MainActivity extends Activity {
    private WebView webView;
    private TextToSpeech tts;
    private boolean ttsReady = false;
    private MediaPlayer mediaPlayer;
    private final ExecutorService ttsExecutor = Executors.newSingleThreadExecutor();
    private final AtomicInteger speechSeq = new AtomicInteger(0);

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);

        tts = new TextToSpeech(this, status -> {
            if (status == TextToSpeech.SUCCESS) {
                ttsReady = true;
                tts.setSpeechRate(0.95f);
                tts.setPitch(1.06f);
            }
        });

        webView = new WebView(this);
        webView.setBackgroundColor(0xFFFFF8EC);
        setContentView(webView);

        WebSettings settings = webView.getSettings();
        settings.setJavaScriptEnabled(true);
        settings.setDomStorageEnabled(true);
        settings.setMediaPlaybackRequiresUserGesture(false);
        settings.setAllowFileAccess(false);

        final WebViewAssetLoader assetLoader = new WebViewAssetLoader.Builder()
                .addPathHandler("/assets/", new WebViewAssetLoader.AssetsPathHandler(this))
                .build();

        webView.setWebViewClient(new WebViewClient() {
            @Override
            public WebResourceResponse shouldInterceptRequest(WebView view, WebResourceRequest request) {
                return assetLoader.shouldInterceptRequest(request.getUrl());
            }

            @Override
            public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
                Uri uri = request.getUrl();
                return uri != null && !"appassets.androidplatform.net".equals(uri.getHost());
            }
        });

        webView.addJavascriptInterface(new TtsBridge(), "AndroidTTS");
        webView.loadUrl("https://appassets.androidplatform.net/assets/web/index.html");
    }

    private void stopMediaPlayer() {
        if (mediaPlayer != null) {
            try {
                if (mediaPlayer.isPlaying()) mediaPlayer.stop();
                mediaPlayer.release();
            } catch (Exception ignored) {}
            mediaPlayer = null;
        }
    }

    private static String sha1Hex(String input) {
        try {
            MessageDigest md = MessageDigest.getInstance("SHA-1");
            byte[] bytes = md.digest(input.getBytes(StandardCharsets.UTF_8));
            StringBuilder sb = new StringBuilder();
            for (byte b : bytes) sb.append(String.format("%02x", b));
            return sb.toString();
        } catch (Exception e) {
            return String.valueOf(input.hashCode());
        }
    }

    private void playOnlineTts(String text, String langShort, int seq) {
        ttsExecutor.execute(() -> {
            try {
                File cacheDir = new File(getCacheDir(), "tts_cache");
                if (!cacheDir.exists()) cacheDir.mkdirs();

                String shortText = text.length() > 180 ? text.substring(0, 180) : text;
                File mp3File = new File(cacheDir, sha1Hex(langShort + ":" + shortText) + ".mp3");

                if (!mp3File.exists() || mp3File.length() < 100) {
                    String q = URLEncoder.encode(shortText, "UTF-8");
                    URL url = new URL("https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl=" + langShort + "&q=" + q);
                    HttpURLConnection conn = (HttpURLConnection) url.openConnection();
                    conn.setRequestProperty("User-Agent", "Mozilla/5.0");
                    conn.setConnectTimeout(6000);
                    conn.setReadTimeout(6000);
                    try (InputStream in = conn.getInputStream(); FileOutputStream out = new FileOutputStream(mp3File)) {
                        byte[] buf = new byte[4096];
                        int n;
                        while ((n = in.read(buf)) > 0) out.write(buf, 0, n);
                    }
                    conn.disconnect();
                }

                if (seq != speechSeq.get() || !mp3File.exists()) return;

                runOnUiThread(() -> {
                    if (seq != speechSeq.get()) return;
                    try {
                        stopMediaPlayer();
                        mediaPlayer = new MediaPlayer();
                        mediaPlayer.setDataSource(mp3File.getAbsolutePath());
                        mediaPlayer.setOnCompletionListener(mp -> stopMediaPlayer());
                        mediaPlayer.prepare();
                        mediaPlayer.start();
                    } catch (Exception ignored) {}
                });
            } catch (Exception ignored) {}
        });
    }

    private class TtsBridge {
        @JavascriptInterface
        public void speak(String text, String langTag) {
            if (text == null || text.isEmpty()) return;
            int seq = speechSeq.incrementAndGet();
            String safeTag = langTag != null ? langTag : "ru-RU";
            String langShort = safeTag.split("-")[0].toLowerCase(Locale.ROOT);

            runOnUiThread(() -> {
                stopMediaPlayer();
                if (ttsReady) {
                    Locale locale = Locale.forLanguageTag(safeTag);
                    int avail = tts.isLanguageAvailable(locale);
                    if (avail >= TextToSpeech.LANG_AVAILABLE) {
                        tts.setLanguage(locale);
                        tts.speak(text, TextToSpeech.QUEUE_FLUSH, null, "quiz_tts_" + seq);
                        return;
                    }
                }
                playOnlineTts(text, langShort, seq);
            });
        }

        @JavascriptInterface
        public void stop() {
            speechSeq.incrementAndGet();
            runOnUiThread(() -> {
                stopMediaPlayer();
                if (ttsReady) tts.stop();
            });
        }
    }

    @Override
    public void onBackPressed() {
        if (webView != null && webView.canGoBack()) {
            webView.goBack();
        } else {
            super.onBackPressed();
        }
    }

    @Override
    protected void onDestroy() {
        speechSeq.incrementAndGet();
        stopMediaPlayer();
        ttsExecutor.shutdownNow();
        if (tts != null) {
            tts.stop();
            tts.shutdown();
        }
        if (webView != null) {
            webView.destroy();
        }
        super.onDestroy();
    }
}
