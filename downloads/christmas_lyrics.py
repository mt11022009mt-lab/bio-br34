# -*- coding: utf-8 -*-
"""
====================================================================
🎄 CHỜ ANH CHÚT THÔI x CHẲNG GIỐNG GIÁNG SINH - CODING LYRICS ❄️
====================================================================
Author : Vibes.Code x Codex Brain
Cách chạy: Mở file này trong VS Code và nhấn nút Play (Run) hoặc gõ:
           python christmas_lyrics.py
====================================================================
"""

import sys
import os
import time
from pathlib import Path

# 1. Bật hỗ trợ UTF-8 và màu sắc TrueColor ANSI trên Windows Terminal / VS Code
if sys.platform == "win32":
    import ctypes
    kernel32 = ctypes.windll.kernel32
    h_out = kernel32.GetStdHandle(-11)  # STD_OUTPUT_HANDLE
    mode = ctypes.c_ulong()
    kernel32.GetConsoleMode(h_out, ctypes.byref(mode))
    kernel32.SetConsoleMode(h_out, mode.value | 0x0004)  # ENABLE_VIRTUAL_TERMINAL_PROCESSING
    if hasattr(sys.stdout, "reconfigure"):
        sys.stdout.reconfigure(encoding="utf-8")

# 2. Khởi tạo âm thanh bằng pygame
try:
    import pygame
    HAS_PYGAME = True
except ImportError:
    HAS_PYGAME = False

# ANSI Color Codes
RESET = "\033[0m"
BOLD = "\033[1m"
DIM = "\033[2m"
HIDE_CURSOR = "\033[?25l"
SHOW_CURSOR = "\033[?25h"

def rgb(r, g, b):
    return f"\033[38;2;{int(r)};{int(g)};{int(b)}m"

def interpolate_rgb(c1, c2, factor):
    factor = max(0.0, min(1.0, factor))
    return (
        int(c1[0] + (c2[0] - c1[0]) * factor),
        int(c1[1] + (c2[1] - c1[1]) * factor),
        int(c1[2] + (c2[2] - c1[2]) * factor),
    )

def multi_gradient_char(char, index, total, palette):
    """Tính màu gradient TrueColor cho từng ký tự."""
    if len(palette) == 1 or total <= 1:
        return f"{rgb(*palette[0])}{BOLD}{char}{RESET}"
    progress = index / (total - 1)
    scaled = progress * (len(palette) - 1)
    idx1 = int(scaled)
    idx2 = min(idx1 + 1, len(palette) - 1)
    factor = scaled - idx1
    r, g, b = interpolate_rgb(palette[idx1], palette[idx2], factor)
    return f"{rgb(r, g, b)}{BOLD}{char}{RESET}"

# Bảng màu Giáng Sinh & Lofi
CHRISTMAS_GLOW = [
    (46, 204, 113),   # Xanh lục bảo
    (241, 196, 15),   # Vàng amber
    (230, 126, 34),   # Cam ấm
    (231, 76, 60),    # Đỏ Noel
    (255, 118, 117),  # Hồng đào
    (0, 242, 254),    # Xanh băng tuyết
]

LOFI_PASTEL = [
    (255, 175, 189),  # Hồng phấn
    (255, 195, 160),  # Cam pastel
    (240, 240, 240),  # Trắng ngọc
]

WINTER_CYAN = [
    (0, 242, 254),    # Xanh neon
    (79, 172, 254),   # Xanh bầu trời
    (255, 117, 140),  # Hồng san hô
    (240, 240, 240),  # Trắng
]

# Danh sách lời bài hát & thời gian gõ từng chữ (text, char_delay, pause_delay, palette)
LYRICS = [
    ("Giáng sinh chẳng giống giáng sinh", 0.11, 0.45, CHRISTMAS_GLOW),
    ("Chờ anh chút thôi", 0.09, 0.38, LOFI_PASTEL),
    ("Khi mùa đông vừa sang", 0.08, 0.28, LOFI_PASTEL),
    ("Xếp lại hết ngổn ngang", 0.08, 0.08, LOFI_PASTEL),
    ("Chờ chút thôi - Rồi anh sẽ tìm tới", 0.10, 0.85, WINTER_CYAN),
    ("Chờ anh chút thôi", 0.09, 0.65, LOFI_PASTEL),
    ("Đã phiền em phải đợi", 0.08, 0.22, LOFI_PASTEL),
    ("Có anh ở đây rồi", 0.09, 0.68, WINTER_CYAN),
    ("Vẫn gần em thôi - Dù xa cách khung trời", 0.09, 0.60, CHRISTMAS_GLOW),
]

def typewriter(text, char_delay, palette):
    """Gõ từng ký tự với con trỏ nhấp nháy phát sáng."""
    n_chars = len(text)
    cursor = f"{rgb(0, 242, 254)}▌{RESET}"

    for i, char in enumerate(text):
        styled_char = multi_gradient_char(char, i, n_chars, palette)
        sys.stdout.write(f"{styled_char}{cursor}")
        sys.stdout.flush()
        time.sleep(char_delay)
        # Xóa con trỏ
        sys.stdout.write("\b \b")
        sys.stdout.flush()
    print()

def main():
    try:
        sys.stdout.write(HIDE_CURSOR)
        sys.stdout.flush()

        # Dọn sạch terminal
        os.system("cls" if os.name == "nt" else "clear")

        # Khung viền mở đầu
        print()
        print(f"  {rgb(0, 242, 254)}╭────────────────────────────────────────────────────────────╮{RESET}")
        print(f"  {rgb(0, 242, 254)}│  ❄  VIBES.CODE  •  CHỜ ANH CHÚT THÔI x GIÁNG SINH   ❄     │{RESET}")
        print(f"  {rgb(0, 242, 254)}│  ♪  Mashup: Kanashi  │  VS Code Terminal Edition           │{RESET}")
        print(f"  {rgb(0, 242, 254)}╰────────────────────────────────────────────────────────────╯{RESET}")
        print()

        # Tìm và phát file audio.mp3 trong cùng thư mục
        base_dir = Path(__file__).resolve().parent
        audio_file = base_dir / "audio.mp3"

        if HAS_PYGAME and audio_file.exists():
            pygame.mixer.init()
            pygame.mixer.music.load(str(audio_file))
            pygame.mixer.music.play()
            time.sleep(0.5)  # Canh đúng nhịp beat drop
        else:
            if not HAS_PYGAME:
                print(f"  {DIM}[Gợi ý: Cài đặt pygame-ce bằng 'pip install pygame-ce' để nghe nhạc]{RESET}\n")
            time.sleep(0.5)

        # Chạy từng dòng lyric
        for text, char_delay, pause_delay, palette in LYRICS:
            sys.stdout.write("  ")
            typewriter(text, char_delay, palette)
            time.sleep(pause_delay)

        print()
        print(f"  {rgb(46, 204, 113)}✨ [ Hoàn thành • Chúc bạn một mùa Giáng Sinh ấm áp! ] 🎄{RESET}\n")
        time.sleep(1.5)

    except KeyboardInterrupt:
        print(f"\n\n  {DIM}[ Đã dừng ]{RESET}")
    finally:
        sys.stdout.write(SHOW_CURSOR)
        sys.stdout.flush()
        if HAS_PYGAME:
            try:
                pygame.mixer.music.stop()
            except Exception:
                pass

if __name__ == "__main__":
    main()
