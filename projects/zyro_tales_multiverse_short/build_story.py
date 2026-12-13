#!/usr/bin/env python3
"""Build the deterministic Zyro Tales multiverse storyboard."""
import json
from pathlib import Path

PROJ = Path(__file__).resolve().parent

cast = {
    "zyro": {
        "preset": "boy", "skin": "#e9b98f", "shirt": "#c62828",
        "shirtDesign": "hoodie", "accent": "#7f1d1d", "pants": "#202733",
        "shoes": "#111418", "sleeves": "long", "hair": "spiky",
        "hairColor": "#141414", "backpack": "#111418", "scale": 1.0,
        "expr": "nervous",
    },
    "friend": {
        "preset": "boy", "skin": "#d9b08c", "shirt": "#557a95",
        "shirtDesign": "hoodie", "accent": "#3c5568", "pants": "#262b31",
        "shoes": "#15181c", "sleeves": "long", "hair": "short",
        "hairColor": "#3a2a1e", "scale": 1.04, "expr": "sad",
    },
    "mom": {
        "preset": "mom", "skin": "#f1c9a5", "shirt": "#e7a65d",
        "shirtDesign": "plain", "pants": "#3f5465", "shoes": "#f2f2f2",
        "sleeves": "long", "hair": "bob", "hairColor": "#5a3a1e",
        "scale": 1.02, "expr": "smile",
    },
    "dad": {
        "preset": "dad", "skin": "#e9b98f", "shirt": "#3a78b8",
        "shirtDesign": "plain", "pants": "#34343c", "shoes": "#f7f7f2",
        "sleeves": "long", "hair": "short", "hairColor": "#2a1a0e",
        "scale": 1.06, "expr": "smile",
    },
    "mara": {
        "preset": "girl", "skin": "#f1c9a5", "shirt": "#7ab86b",
        "shirtDesign": "stripe", "accent": "#fff1c8", "pants": "#4a5d8a",
        "shoes": "#ffffff", "sleeves": "long", "hair": "pony",
        "hairColor": "#6b3d1e", "scale": .96, "expr": "happy",
    },
}

shots = [
    {
        "set": "multiverse_city", "mood": "disaster", "in": "cut",
        "lines": [{"text": "*TEN SECONDS.*", "capStart": -1}, "*ONE UNIVERSE.*", "I had to decide", "who *disappeared.*"],
        "cast": {
            "zyro": {
                "spot": "center", "face": "front", "expr": "nervous",
                "do": [
                    {"do": "look", "at": 0, "dur": 1.1, "yaw": 0, "down": -0.28, "sfx": False},
                    {"do": "tremble", "at": 0, "dur": .55, "sfx": False},
                    {"do": "point", "at": "I had to decide", "dur": .75, "dir": "forward", "sfx": False},
                    {"do": "tremble", "at": "who disappeared.", "dur": .55, "sfx": False},
                ],
            },
        },
        "camera": {
            "raw": {
                "from": {"pos": [0, 6.0, 26], "look": [0, 12, -18], "fov": 57},
                "to": {"pos": [0, 6.5, 22], "look": [0, 12, -18], "fov": 53},
            },
            "ease": "out",
            "handheld": True,
        },
        "fx": [
            {"countdown": {"from": 10, "zeroAt": 23.23, "global": True, "label": "MULTIVERSE COLLAPSE"}},
            {"sfx": "whoosh_long", "at": 0, "gain": .28},
            {"shake": .10, "at": "ONE UNIVERSE.", "dur": .30, "gain": .55},
        ],
    },
    {
        "set": "multiverse_city", "mood": "disaster", "in": "whip",
        "lines": ["*Three worlds.*", "One *survivor.*"],
        "cast": {},
        "camera": {
            "raw": {
                "from": {"pos": [-12, 20, 8], "look": [0, 23, -32], "fov": 52},
                "to": {"pos": [12, 18, 8], "look": [0, 23, -32], "fov": 52},
            },
            "move": "static",
        },
        "fx": [
            {"countdown": {"from": 10, "zeroAt": 23.23, "global": True, "label": "MULTIVERSE COLLAPSE"}},
            {"sfx": "riser", "at": 0, "gain": .20},
        ],
    },
    {
        "set": "golden_city", "mood": "golden", "in": "whip",
        "lines": ["One was full", "of *riches.*"],
        "cast": {},
        "camera": {
            "raw": {
                "from": {"pos": [0, 9, 28], "look": [0, 14, -22], "fov": 54},
                "to": {"pos": [7, 8, 22], "look": [0, 12, -22], "fov": 54},
            },
            "move": "static",
        },
        "fx": [
            {"countdown": {"from": 10, "zeroAt": 23.23, "global": True, "label": "MULTIVERSE COLLAPSE"}},
            {"sfx": "sparkle", "at": "riches.", "gain": .20},
        ],
    },
    {
        "set": "friends_world", "mood": "friends", "in": "whip",
        "lines": ["Another held", "everyone I *loved.*"],
        "cast": {
            "mom": {"at": [-3.2, 0, 7.5], "face": "front", "expr": "smile", "do": [{"do": "wave", "at": 0, "dur": 1.1, "sfx": False}]},
            "dad": {"at": [3.2, 0, 7.5], "face": "front", "expr": "smile", "do": [{"do": "nod", "at": .2, "dur": .6, "sfx": False}]},
            "mara": {"at": [0, 0, 6.8], "face": "front", "expr": "happy", "do": [{"do": "wave", "at": .1, "dur": 1.0, "sfx": False}]},
        },
        "extras": {"crowd": {"n": 6, "rows": 1, "center": [0, 0, 1.5], "yaw": 180, "spacing": 2.6, "expr": "smile"}},
        "camera": {"on": ["mom", "dad", "mara"], "shot": "full", "angle": "eye", "from": "front", "move": "push", "amount": .18},
        "fx": [
            {"countdown": {"from": 10, "zeroAt": 23.23, "global": True, "label": "MULTIVERSE COLLAPSE"}},
            {"sfx": "day_chime", "at": 0, "gain": .14},
        ],
    },
    {
        "set": "forgotten_world", "mood": "forgotten", "in": "whip",
        "lines": ["But the last one", "looked *empty.*"],
        "cast": {
            "zyro": {"spot": "center", "face": "friend", "expr": "surprised"},
            "friend": {"spot": "friend", "face": "zyro", "expr": "sad"},
        },
        "camera": {
            "raw": {
                "from": {"pos": [0, 8, 22], "look": [0, 5, -18], "fov": 55},
                "to": {"pos": [0, 6, 16], "look": [0, 4, -18], "fov": 55},
            },
            "move": "static",
        },
        "fx": [
            {"countdown": {"from": 10, "zeroAt": 23.23, "global": True, "label": "MULTIVERSE COLLAPSE"}},
            {"sfx": "whoosh_long", "at": 0, "gain": .16},
        ],
    },
    {
        "set": "forgotten_world", "mood": "forgotten", "in": "cut",
        "lines": ["Until I saw", "*him.*"],
        "cast": {
            "zyro": {"at": [0, 0, 3], "face": "friend", "expr": "surprised", "do": [{"do": "walk", "at": 0, "to": [0, 0, -1], "dur": 1.25, "face": "friend", "sfx": False}, {"expr": "shock", "at": "him."}]},
            "friend": {"spot": "friend", "face": "zyro", "expr": "sad"},
        },
        "camera": {"on": "zyro", "shot": "medium", "angle": "eye", "from": "front-right", "move": "push", "amount": .20, "whip": {"to": "friend", "at": "him.", "dur": .28, "shot": "medium"}},
        "fx": [
            {"countdown": {"from": 10, "zeroAt": 23.23, "global": True, "label": "MULTIVERSE COLLAPSE"}},
            {"sparkle": "friend", "at": "him.", "gain": .28},
        ],
    },
    {
        "set": "forgotten_world", "mood": "forgotten", "in": "cut",
        "lines": ["*My first*", "*Roblox friend.*"],
        "cast": {
            "zyro": {"at": [0, 0, -1], "face": "friend", "expr": "shock", "do": [{"do": "look", "at": 0, "dur": 1.0, "yaw": -.12, "down": .02, "sfx": False}]},
            "friend": {"spot": "friend", "face": "zyro", "expr": "sad"},
        },
        "camera": {"on": "zyro", "shot": "close", "angle": "eye", "from": "front-left", "move": "orbit-right", "amount": .12},
        "fx": [
            {"countdown": {"from": 10, "zeroAt": 23.23, "global": True, "label": "MULTIVERSE COLLAPSE"}},
            {"glint": "zyro", "at": "Roblox friend.", "gain": .22},
        ],
    },
    {
        "set": "forgotten_world", "mood": "forgotten", "in": "cut",
        "lines": ["The one who", "*vanished* years ago."],
        "cast": {
            "friend": {"spot": "friend", "face": "front", "expr": "sad", "do": [{"do": "look", "at": 0, "dur": .9, "down": -.22, "sfx": False}, {"do": "nod", "at": "vanished", "dur": .55, "sfx": False}]},
            "zyro": {"at": [0, 0, -5], "face": "friend", "expr": "shock"},
        },
        "camera": {"on": "friend", "shot": "close", "angle": "eye", "from": "front-right", "move": "push", "amount": .16},
        "fx": [
            {"countdown": {"from": 10, "zeroAt": 23.23, "global": True, "label": "MULTIVERSE COLLAPSE"}},
            {"sfx": "night_hit", "at": "vanished", "gain": .12},
        ],
    },
    {
        "set": "system_void", "mood": "night", "in": "glitch",
        "lines": ["Then the system", "*warned me:*"],
        "cast": {
            "zyro": {"spot": "center", "face": "front", "expr": "nervous", "do": [{"do": "point", "at": "warned me:", "dur": .7, "dir": "forward", "sfx": False}]},
        },
        "props": [{"type": "selection_console", "at": [0, 0, 1], "yaw": 0}],
        "camera": {"raw": {"from": {"pos": [4, 4.2, 13], "look": [0, 2.7, 0], "fov": 50}, "to": {"pos": [3.2, 4.0, 11], "look": [0, 2.6, 0], "fov": 50}}, "move": "static"},
        "fx": [
            {"countdown": {"from": 10, "zeroAt": 23.23, "global": True, "label": "MULTIVERSE COLLAPSE"}},
            {"sfx": "alert", "at": "warned me:", "gain": .24},
        ],
    },
    {
        "set": "system_void", "mood": "night", "in": "cut",
        "lines": ["'Save this world,", "and everyone you love", "will *disappear.*'"],
        "cast": {
            "zyro": {"spot": "center", "face": "front", "expr": "scared", "do": [{"do": "tremble", "at": "disappear.", "dur": .7, "sfx": False}]},
        },
        "props": [
            {"type": "selection_console", "at": [0, 0, 1], "yaw": 0},
            {"type": "holo_world", "kind": "gold", "at": [-4.4, 0, -3.2], "yaw": 18, "scale": .9},
            {"type": "holo_world", "kind": "friends", "at": [4.4, 0, -3.2], "yaw": -18, "scale": .9},
        ],
        "camera": {"raw": {"from": {"pos": [0, 4.4, 13], "look": [0, 2.4, -1], "fov": 52}, "to": {"pos": [0, 4.1, 11], "look": [0, 2.4, -1], "fov": 52}}, "move": "static"},
        "fx": [
            {"warning": {"dur": 3.2}},
            {"countdown": {"from": 10, "zeroAt": 23.23, "global": True, "label": "MULTIVERSE COLLAPSE"}},
            {"shake": .08, "at": "disappear.", "dur": .32, "gain": .45},
        ],
    },
    {
        "set": "multiverse_city", "mood": "disaster", "in": "glitch",
        "lines": ["I *couldn't choose.*"],
        "cast": {
            "zyro": {"spot": "center", "face": "front", "expr": "scared", "do": [{"do": "point", "at": 0, "dur": .65, "dir": "forward", "sfx": False}, {"do": "headshake", "at": "couldn't choose.+0.15", "dur": .65, "sfx": False}, {"expr": "sad", "at": "couldn't choose.+0.45"}]},
        },
        "camera": {"on": "zyro", "shot": "close", "angle": "low", "from": "front", "move": "push", "amount": .14},
        "fx": [
            {"countdown": {"from": 10, "zeroAt": 23.23, "global": True, "label": "MULTIVERSE COLLAPSE"}},
            {"punch": .10, "at": "couldn't choose.", "gain": .28},
        ],
    },
    {
        "set": "multiverse_city", "mood": "disaster", "in": "cut",
        "lines": ["The countdown", "hit *zero.*"],
        "cast": {
            "zyro": {"spot": "center", "face": "front", "expr": "shock", "do": [{"do": "tremble", "at": 0, "dur": 1.0, "sfx": False}]},
        },
        "props": [{"type": "selection_console", "at": [0, 0, 3.2], "yaw": 0, "scale": .72}],
        "camera": {"on": [0, 2.0, 3.2], "shot": "close", "angle": "eye", "from": "front-right", "move": "push", "amount": .10},
        "fx": [
            {"countdown": {"from": 10, "zeroAt": 23.23, "global": True, "label": "MULTIVERSE COLLAPSE"}},
            {"shake": .14, "at": "zero.", "dur": .40, "gain": .75},
            {"fade": "out", "at": "zero.+0.12", "dur": .35},
        ],
    },
    {
        "set": "void", "mood": "night", "in": "cut",
        "lines": ["But instead", "of *ending…*"],
        "cast": {},
        "camera": {"on": "center", "shot": "wide", "angle": "eye", "from": "front", "move": "static"},
        "fx": [
            {"sfx": "thud", "at": 0, "gain": .28},
            {"fade": "in", "at": .15, "dur": .35},
        ],
    },
    {
        "set": "system_void", "mood": "night", "in": "glitch",
        "lines": ["The screen", "*reset.*"],
        "cast": {
            "zyro": {"spot": "center", "face": "front", "expr": "shock"},
        },
        "props": [{"type": "selection_console", "at": [0, 0, 1], "yaw": 0}],
        "camera": {"raw": {"from": {"pos": [0, 4.4, 13], "look": [0, 2.4, 0], "fov": 52}, "to": {"pos": [0, 4.1, 11], "look": [0, 2.4, 0], "fov": 52}}, "move": "static"},
        "fx": [
            {"resetFlash": {"dur": .42}, "at": "reset."},
            {"countdown": {"from": 10, "value": 10, "label": "CYCLE RESTARTED"}, "at": "reset."},
            {"sfx": "impact", "at": "reset.+0.08", "gain": .45},
        ],
    },
    {
        "set": "multiverse_city", "mood": "disaster", "in": "glitch", "matchEnd": True,
        "lines": ["*TEN SECONDS.*"],
        "cast": {
            "zyro": {
                "spot": "center", "face": "front", "expr": "nervous",
                "do": [{"do": "look", "at": 0, "dur": 1.1, "yaw": 0, "down": -0.28, "sfx": False}],
            },
        },
        "camera": {
            "raw": {
                "from": {"pos": [0, 6.0, 26], "look": [0, 12, -18], "fov": 57},
                "to": {"pos": [0, 6.0, 26], "look": [0, 12, -18], "fov": 57},
            },
            "handheld": True,
        },
        "fx": [
            {"countdown": {"from": 10, "value": 10, "label": "MULTIVERSE COLLAPSE"}},
            {"sfx": "whoosh_long", "at": 0, "gain": .18},
        ],
    },
]

story = {
    "title": "Zyro Tales — I Had 10 Seconds to Save the Multiverse",
    "logline": "Given ten seconds to save one of three colliding universes, Zyro finds his missing friend in the forgotten world and refuses to choose — only for the countdown to reset.",
    "fps": 30,
    "width": 1080,
    "height": 1920,
    "lead": 0,
    "tail": 0,
    "seed": 101,
    "style": {
        "caption": {
            "size": 64, "y": 0.70, "anim": "pop", "uppercase": True,
            "color": "#ffffff", "highlight": "#ffd84d", "stroke": 14,
            "strokeColor": "#000000",
        },
        "captions": True,
        "saturate": 1.08,
        "contrast": 1.07,
        "brightness": 1.0,
        "vignette": 0.38,
        "progress": False,
        "cutSfx": False,
        "blurSamples": 8,
    },
    "cast": cast,
    "shots": shots,
}

(PROJ / "story.json").write_text(json.dumps(story, indent=2, ensure_ascii=False) + "\n")
print(f"wrote story.json: {len(shots)} shots, {sum(len(s['lines']) for s in shots)} caption lines")
