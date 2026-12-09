"""TTS in-process LRU cache tests. Skipped when routes_training's deps (httpx)
aren't installed."""
import pytest

rt = pytest.importorskip("app.routes_training")


@pytest.fixture(autouse=True)
def _clear_cache():
    rt._tts_cache.clear()
    yield
    rt._tts_cache.clear()


def test_put_then_get_returns_bytes():
    key = rt._tts_cache_key("voiceA", "halo dunia", 1.0)
    assert rt._tts_cache_get(key) is None
    rt._tts_cache_put(key, b"audio-bytes")
    assert rt._tts_cache_get(key) == b"audio-bytes"


def test_key_varies_by_voice_text_and_speed():
    assert rt._tts_cache_key("v1", "x", 1.0) != rt._tts_cache_key("v2", "x", 1.0)
    assert rt._tts_cache_key("v1", "x", 1.0) != rt._tts_cache_key("v1", "y", 1.0)
    assert rt._tts_cache_key("v1", "x", 1.0) != rt._tts_cache_key("v1", "x", 0.9)


def test_lru_eviction_bounds_size():
    for i in range(rt._TTS_CACHE_MAX + 10):
        rt._tts_cache_put(rt._tts_cache_key("v", str(i), 1.0), b"a")
    assert len(rt._tts_cache) == rt._TTS_CACHE_MAX
    # The oldest entries should have been evicted.
    assert rt._tts_cache_get(rt._tts_cache_key("v", "0", 1.0)) is None
    assert rt._tts_cache_get(rt._tts_cache_key("v", str(rt._TTS_CACHE_MAX + 9), 1.0)) is not None
