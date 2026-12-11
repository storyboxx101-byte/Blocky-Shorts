#!/usr/bin/env python3
"""Build the 250-second cinematic storyboard for The Sea Beneath the Sand."""
import json
from pathlib import Path

P = Path(__file__).resolve().parent
cast = {
    "kavi": {"preset": "boy", "skin": "#e7b58b", "shirt": "#b83b32", "shirtDesign": "hoodie", "accent": "#7f2522", "pants": "#4a3b32", "shoes": "#4a3224", "sleeves": "long", "hair": "spiky", "hairColor": "#171717", "backpack": "#6b452c", "mapScroll": True, "compassNecklace": True, "hoodDown": True, "scale": 1.0, "expr": "curious"},
    "elder": {"preset": "grandpa", "skin": "#d9ab82", "shirt": "#d8c6a2", "pants": "#6b5b45", "shoes": "#4a3526", "sleeves": "long", "hair": "bald", "beard": "#e5ddca", "hat": "turban", "hatColor": "#e3d4b2", "extras": [], "scale": 1.02},
    "scarf_girl": {"preset": "girl", "skin": "#d9a87e", "shirt": "#4f7f8e", "shirtDesign": "plain", "pants": "#66513d", "shoes": "#4a3526", "sleeves": "long", "hair": "bob", "hairColor": "#2a1b14", "hat": "headscarf", "hatColor": "#3f6f86", "extras": [], "scale": .97},
    "young_man": {"preset": "boy", "skin": "#c58c5c", "shirt": "#b88b54", "shirtDesign": "vest", "pants": "#5c4937", "shoes": "#3b2b20", "sleeves": "none", "hair": "short", "hairColor": "#251a12", "extras": [], "scale": 1.04},
    "turban_man": {"preset": "dad", "skin": "#b97c50", "shirt": "#d3bd92", "pants": "#6f573d", "shoes": "#43301f", "sleeves": "long", "hair": "short", "hairColor": "#2b1c12", "hat": "turban", "hatColor": "#b64736", "extras": ["stache"], "scale": 1.05},
    "grandmother": {"preset": "grandma", "skin": "#d7a47b", "shirt": "#7d6a58", "pants": "#55483e", "shoes": "#3d3028", "sleeves": "long", "hair": "bun", "hairColor": "#d7d0bf", "hat": "headscarf", "hatColor": "#8f7b64", "extras": [], "scale": .98},
}
shots = []
def raw(fr, to, ease="inout"):
    return {"raw": {"from": fr, "to": to}, "ease": ease}
def pos(look, fov=50): return {"pos": look[0], "look": look[1], "fov": fov}
def shot(set_, mood, lines, camera=None, actors=None, props=None, fx=None, **kw):
    d = {"set": set_, "mood": mood, "lines": lines, "camera": camera or {"raw": {"from": {"pos": [0,5,14], "look": [0,3,0], "fov": 50}, "to": {"pos": [0,5,12], "look": [0,3,0], "fov": 50}}}}
    if actors: d["cast"] = actors
    if props: d["props"] = props
    if fx: d["fx"] = fx
    d.update(kw); shots.append(d)
def k(spot="center", expr="curious", **kw): return {"spot": spot, "face": "front", "expr": expr, **kw}

# 1 — THE IMPOSSIBLE MAP (0:00–0:25)
shot("desert", "desert", ["Nobody in Namar believed", "there had ever been an ocean here."], raw(pos(([-18,13,48],[0,8,-72],50)), pos(([-8,16,38],[0,10,-82],48)), "out"), fx=[{"sfx":"wind","at":0,"gain":.25}])
shot("workshop", "workshop", ["But Kavi had found something", "that made no sense."], raw(pos(([-7,5,10],[0,3,-1],48)), pos(([-4,4.3,8],[0,3,0],46))), {"kavi":k("kavi", "curious", hold={"type":"map","arm":"L"}, do=[{"do":"look","at":0,"dur":2,"down":.25,"yaw":0},{"do":"point","at":"something","dur":1.2,"dir":"forward"}])})
shot("workshop", "workshop", ["A coastline.", "Drawn on a map of a desert", "that had never seen water."], raw(pos(([0,7.2,4.8],[0,2.75,1.5],42)), pos(([1.5,6.2,3.8],[0,2.75,1.5],40)), "out"), props=[{"type":"map","at":[0,2.78,1.5],"yaw":0}], fx=[{"glint":"tablet","at":"A coastline.","gain":.2,"gx":0,"gy":1.08,"gz":.25,"size":56,"dur":.8,"halo":True,"color":"#d9ffff"}])
shot("workshop", "workshop", ["Most people laughed at him.", "But Kavi noticed something strange."], raw(pos(([3.8,4.6,7.5],[0,3.8,2],43)), pos(([2.5,4.2,6.5],[0,3.8,2],42))), {"kavi":k("kavi","surprised", hold={"type":"map","arm":"L"}, do=[{"do":"point","at":"noticed","dur":1.1,"dir":"forward"},{"do":"point","at":"strange","dur":1.4,"dir":"forward"}]), "elder":k("window","smile", do=[{"do":"laugh","at":0,"dur":1.2},{"do":"point","at":"laughed","dur":1.2}])}, props=[{"type":"compass","at":[0,2.85,1.5],"yaw":0}])
shot("workshop", "workshop", ["The map showed a tiny symbol", "beside the coastline."], raw(pos(([0,6.5,4],[0,2.78,1.5],38)), pos(([0,5.6,3.2],[0,2.78,1.5],36)), "in"), props=[{"type":"map","at":[0,2.78,1.5],"yaw":0}], fx=[{"pulse":{"at":"symbol","x":.54,"y":.56,"dur":1.0},"at":"symbol","gain":.25}])
shot("workshop", "workshop", ["A well."], raw(pos(([0,4.6,3.7],[0,2.85,1.5],32)), pos(([0,4.2,3.2],[0,2.85,1.5],30)), "in"), props=[{"type":"map","at":[0,2.78,1.5],"yaw":0}])
shot("workshop", "workshop", ["And unlike every other well in the desert…", "this one had never been filled with sand."], raw(pos(([-4,4.4,8],[0,3.5,2],44)), pos(([-2,4.1,7],[0,3.6,2],43))), {"kavi":k("kavi","curious", hold={"type":"compass","arm":"R"}, do=[{"do":"think","at":"never","dur":2.2}])})

# 2 — THE FORGOTTEN WELL (0:25–0:55)
shot("namar", "night", ["That night, he followed the map", "beyond the city."], raw(pos(([0,9,28],[0,5,-25],53)), pos(([0,7,20],[0,5,-30],52)), "out"), {"kavi":k("gate","curious", do=[{"do":"walk","at":0,"to":[0,0,-8],"dur":5,"face":"back"}])}, fx=[{"sfx":"night_hit","at":0,"gain":.18}])
shot("desert", "night", ["Behind a wall of ancient ruins,", "he found it."], raw(pos(([12,6,18],[0,2,-4],50)), pos(([7,4.5,13],[0,2,-2],48)), "out"), {"kavi":k("center","surprised", do=[{"do":"walk","at":0,"to":[0,0,4],"dur":3,"face":"front"}])})
shot("well", "night", ["An enormous stone well."], raw(pos(([10,7,14],[0,2.2,0],48)), pos(([7,5.5,11],[0,2.1,0],46)), "out"), {"kavi":k("approach","surprised", do=[{"do":"look","at":"enormous","dur":1.8,"down":-.25},{"do":"recoil","at":"stone","dur":1.0}])}, fx=[{"sfx":"impact","at":0,"gain":.25}])
shot("well", "night", ["He lowered a rope, climbed down,", "and kept going."], raw(pos(([0,6,8],[0,2,0],45)), pos(([0,1,4],[0,-1,0],44)), "in"), {"kavi":k("rim","curious", do=[{"do":"kneel","at":0,"dur":1.3},{"do":"point","at":"rope","dur":1.0,"dir":"down"},{"do":"walk","at":1.5,"to":[0,-3,0],"dur":3,"face":"back"},{"do":"look","at":"going","dur":1.1,"down":.5}])})
shot("cavern", "cavern", ["Deeper than any well", "should have gone."], raw(pos(([0,2,10],[0,-1,-12],50)), pos(([0,-3,5],[0,-3,-18],52)), "in"), {"kavi":k("center","nervous", do=[{"do":"sneak","at":0,"dur":3},{"do":"look","at":"well","dur":1.3,"yaw":-.4,"down":-.15},{"do":"tremble","at":"any","dur":1.0}])}, fx=[{"sfx":"drip","at":0,"gain":.3}])

# 3 — THE DESCENT (0:55–1:15)
shot("cavern", "cavern", ["Until the darkness opened."], raw(pos(([0,0,8],[0,1,-20],54)), pos(([0,2,4],[0,2,-30],56)), "out"), {"kavi":k("center","surprised", do=[{"do":"look","at":0,"dur":2.5,"down":-.15,"yaw":0},{"do":"point","at":"opened","dur":1.3,"dir":"forward"},{"do":"recoil","at":"darkness","dur":.8}])}, fx=[{"sfx":"whoosh_long","at":"opened","gain":.3}])
shot("cavern", "cavern", ["And beneath the desert…"], raw(pos(([0,3,10],[0,0,-18],58)), pos(([0,4,14],[0,0,-25],60)), "out"), {"kavi":k("ledge","surprised")})
shot("ocean", "ocean", ["Was an ocean."], raw(pos(([0,3,12],[0,1,-25],55)), pos(([0,6,22],[0,1,-35],58)), "out"), {"kavi":k("ledge","surprised")}, fx=[{"sfx":"song_wave","at":0,"gain":.22}])

# 4 — HIDDEN OCEAN REVEAL (1:15–1:45)
shot("ocean", "ocean", ["An entire ocean.", "Hidden beneath thousands of miles of sand."], raw(pos(([0,5,18],[0,1,-35],55)), pos(([0,11,34],[0,1,-45],60)), "out"), {"kavi":k("ledge","surprised")}, props=[{"type":"fish_school","at":[0,5,-12],"scale":1.0,"n":22}])
shot("drowned_city", "ocean", ["Ancient towers rose from the water.", "Ships rested between ruined buildings."], raw(pos(([16,10,20],[0,5,-25],52)), pos(([7,7,12],[0,5,-30],54)), "out"), props=[{"type":"fish_school","at":[-5,4,-8],"n":16}])
shot("drowned_city", "ocean", ["Glowing plants illuminated streets", "that nobody had walked for centuries."], raw(pos(([-8,3.5,9],[0,2,-18],50)), pos(([-2,3,3],[0,2,-25],52)), "out"), {"kavi":k("street","curious", do=[{"do":"walk","at":0,"to":[0,0,-3],"dur":4},{"do":"look","at":"streets","dur":1.2,"yaw":.4,"down":.1}])})
shot("drowned_city", "ocean", ["Kavi wasn't the first person", "to discover this place."], raw(pos(([4,4,9],[0,3,1],42)), pos(([2.5,3.8,7],[0,3,1],42))), {"kavi":k("tablet","curious", do=[{"do":"look","at":0,"dur":1.8,"yaw":-.4,"down":.15},{"do":"point","at":"first","dur":1.2,"dir":"down"}])})
shot("drowned_city", "ocean", ["He was simply the first to return."], raw(pos(([-3,4,8],[0,3,1],44)), pos(([-1,3.7,6],[0,3,1],43)), "out"), {"kavi":k("tablet","curious", hold={"type":"map","arm":"L"}, do=[{"do":"point","dir":"forward","at":0,"dur":1.5},{"do":"look","at":"return","dur":1.2,"down":.2,"yaw":.2}])})

# 5 — LOST CITY AND SURA (1:45–2:15)
shot("sura_chamber", "ocean", ["Then he heard something."], raw(pos(([0,4,12],[0,2,-15],52)), pos(([2,4,10],[0,2,-18],53))), {"kavi":k("ledge","curious", do=[{"do":"look","at":0,"dur":2,"yaw":-.5,"down":-.1}])}, fx=[{"sfx":"song_wave","at":0,"gain":.25}])
shot("sura_chamber", "ocean", ["A song.", "It came from somewhere beyond the ruins."], raw(pos(([-8,5,8],[0,3,-20],52)), pos(([-3,5,3],[0,3,-28],55)), "out"), props=[{"type":"fish_school","at":[0,4,-10],"n":18}], fx=[{"song":{"at":"A song.","dur":3.2},"at":"A song.","gain":.3}])
shot("sura_chamber", "ocean", ["He followed it", "until he saw a creature", "larger than anything he had ever imagined."], raw(pos(([0,4,14],[0,3,-18],55)), pos(([0,5,20],[0,3,-22],58)), "out"), {"kavi":k("center","surprised", do=[{"do":"walk","at":0,"to":[0,0,3],"dur":3},{"do":"turn","at":"creature","dur":.6,"to":"front"},{"do":"recoil","at":"larger","dur":.8},{"do":"look","at":"imagined","dur":1.3,"down":-.25}])}, props=[{"type":"sura","at":[0,3,-18],"yaw":0,"scale":.9}])
shot("sura_chamber", "ocean", ["Its body glowed like the stars."], raw(pos(([15,6,2],[0,3,-17],46)), pos(([12,5.5,0],[0,3,-17],48)), "out"), props=[{"type":"sura","at":[0,3,-18],"yaw":0,"scale":.9}], fx=[{"pulse":{"at":0,"x":.5,"y":.48,"dur":2.4},"at":0,"gain":.22}])
shot("sura_chamber", "ocean", ["It was blind.", "But somehow… it knew he was there."], raw(pos(([10,4.8,5],[1,3,-16],43)), pos(([8,4.5,3],[1,3,-16],44))), {"kavi":k("center","nervous", do=[{"do":"tremble","at":"blind","dur":1.2},{"do":"look","at":"knew","dur":1.5,"yaw":.35,"down":-.15}])}, props=[{"type":"sura","at":[0,3,-18],"yaw":0,"scale":.9}])
shot("drowned_city", "ocean", ["Then Kavi found a stone tablet."], raw(pos(([3,4,7],[0,2,1],42)), pos(([2,3.6,5],[0,2,1],42))), {"kavi":k("tablet","curious", do=[{"do":"kneel","at":0,"dur":2.5}])}, props=[{"type":"tablet","at":[0,.15,1],"yaw":0}])
shot("drowned_city", "ocean", ["The carvings showed the creature", "surrounded by waves."], raw(pos(([0,4.6,5.5],[0,1.4,1],38)), pos(([0,4.1,4.5],[0,1.4,1],37)), "in"), props=[{"type":"tablet","at":[0,.15,1],"yaw":0}])
shot("drowned_city", "ocean", ["And beneath it,", "an enormous machine."], raw(pos(([0,4.5,5],[0,1.4,1],38)), pos(([0,5.5,7],[0,1.4,-3],44)), "out"), props=[{"type":"tablet","at":[0,.15,1],"yaw":0}])
shot("drowned_city", "ocean", ["The tablet revealed something terrifying."], raw(pos(([2,3.8,5],[0,1.5,1],40)), pos(([1,3.4,4],[0,1.5,1],39))), {"kavi":k("tablet","scared", do=[{"do":"tremble","at":"terrifying","dur":1.5},{"do":"point","at":"terrifying","dur":.9,"dir":"down"},{"do":"recoil","at":"revealed","dur":.8}])}, props=[{"type":"tablet","at":[0,.15,1],"yaw":0}])
shot("machine", "machine", ["The ocean wasn't disappearing naturally."], raw(pos(([11,8,14],[0,6,-15],50)), pos(([7,7,10],[0,6,-18],52)), "out"), {"kavi":k("console","scared", do=[{"do":"point","at":"disappearing","dur":1.2,"dir":"forward"},{"do":"recoil","at":"naturally","dur":.8}])})
shot("machine", "machine", ["An ancient machine was draining it."], raw(pos(([0,7,12],[0,7,-24],48)), pos(([0,6,8],[0,7,-25],50)), "in"), {"kavi":k("console","scared")}, fx=[{"shake":.07,"at":0,"dur":2,"gain":.5}])
shot("machine", "machine", ["And the creature's song", "was the only thing keeping the water alive."], raw(pos(([9,6,8],[0,5,-15],47)), pos(([5,5,5],[0,5,-18],49)), "out"), props=[{"type":"sura","at":[0,3,-20],"yaw":0,"scale":.65}])

# 6 — MACHINE AWAKENS (2:15–2:45)
shot("machine", "machine", ["Suddenly, the ground shook."], raw(pos(([0,4,10],[0,4,-12],50)), pos(([1,4,8],[0,4,-14],52)), "out"), {"kavi":k("console","scared", do=[{"do":"tremble","at":0,"dur":1.6},{"do":"recoil","at":"ground","dur":.7},{"do":"look","at":"shook","dur":1.2,"down":-.2}])}, fx=[{"shake":.14,"at":0,"dur":1.2,"gain":.8}])
shot("machine", "machine", ["The machine had awakened."], raw(pos(([0,9,8],[0,10,-16],48)), pos(([0,8,5],[0,10,-18],50)), "in"), fx=[{"sfx":"riser","at":0,"gain":.35}])
shot("machine", "machine", ["The water began rushing", "toward a gigantic opening beneath the ruins."], raw(pos(([10,6,10],[0,4,-23],50)), pos(([5,5,6],[0,5,-25],54)), "in"), fx=[{"sfx":"whoosh_long","at":0,"gain":.55}])
shot(
    "drowned_city", "machine",
    ["Stone towers collapsed.", "The current pulled Kavi into the darkness."],
    raw(pos(([12,9,16],[0,5,-20],52)), pos(([4,3,5],[0,1,-15],56)), "in"),
    {"kavi": k("street", "scared", base="float", do=[
        {"do":"fall","at":"collapsed","dur":1.6,"dir":"forward"},
        {"do":"move","at":"current","to":[0,-2,-12],"dur":2.5}
    ])},
    fx=[{"shake":.16,"at":"collapsed","dur":1.4,"gain":.9}]
)
shot("sura_chamber", "ocean", ["Sura charged through the water", "and caught him just before he disappeared."], raw(pos(([14,6,12],[0,3,-10],52)), pos(([7,4,7],[0,2,-8],50)), "out"), {"kavi":k("center","scared", base="float", do=[{"do":"move","at":0,"to":[0,1,-2],"dur":2.5},{"do":"reach","at":"caught","dur":1.1}])}, props=[{"type":"sura","at":[0,3,-12],"yaw":0,"scale":.9,"move":{"at":0,"to":[0,1,-3],"dur":2.5}}], fx=[{"sfx":"whoosh_long","at":0,"gain":.65}])

# 7 — ESCAPE AND RESCUE (2:45–3:15)
shot("sura_chamber", "ocean", ["But the creature was weakening."], raw(pos(([10,5,4],[0,3,-12],46)), pos(([7,4.5,2],[0,3,-12],47)), "in"), props=[{"type":"sura","at":[0,3,-12],"yaw":0,"scale":.9,"fadeAt":172}])
shot("sura_chamber", "ocean", ["Its glowing markings began to fade."], raw(pos(([8,4,1],[0,3,-12],42)), pos(([6,3.8,0],[0,3,-12],43)), "in"), props=[{"type":"sura","at":[0,3,-12],"yaw":0,"scale":.9,"fadeAt":172}], fx=[{"pulse":{"at":0,"x":.5,"y":.5,"dur":2.2,"color":"#4a8d9c"},"at":0,"gain":.15}])
shot("sura_chamber", "ocean", ["Kavi remembered the tablet."], raw(pos(([3,4,7],[0,3,0],42)), pos(([2,3.7,5],[0,3,0],42))), {"kavi":k("center","surprised", hold={"type":"map","arm":"L"}, do=[{"do":"think","at":0,"dur":1.4},{"do":"look","at":"tablet","dur":1.2,"down":.25},{"do":"point","at":"remembered","dur":1.0,"dir":"forward"}])})
shot("machine", "machine", ["The machine responded to sound."], raw(pos(([5,5,8],[0,4,-12],46)), pos(([3,4.5,6],[0,4,-14],47)), "in"), {"kavi":k("console","curious", hold={"type":"shell","arm":"R"})}, fx=[{"pulse":{"at":"sound","dur":1.5},"at":"sound","gain":.35}])
shot("machine", "machine", ["He pulled the ancient seashell", "from his backpack."], raw(pos(([2.5,4.2,6.5],[0,3.4,0],40)), pos(([1.5,3.9,5],[0,3.4,0],40))), {"kavi":k("console","curious", hold={"type":"shell","arm":"R"}, do=[{"do":"point","at":"seashell","dur":1.4,"dir":"up"}])})
shot("machine", "machine", ["And suddenly… he understood."], raw(pos(([1.5,4,5],[0,3.6,0],38)), pos(([1,3.8,4],[0,3.6,0],38)), "in"), {"kavi":k("console","surprised", hold={"type":"shell","arm":"R"}, do=[{"do":"look","at":"understood","dur":1.5,"down":-.2,"yaw":0}])})
shot("machine", "machine", ["He placed the shell against", "the ancient stone structure and struck it."], raw(pos(([3,4.5,7],[0,3,0],42)), pos(([2,4,5],[0,3,0],42))), {"kavi":k("console","curious", hold={"type":"shell","arm":"R"}, do=[{"do":"kneel","at":0,"dur":1.2},{"do":"slam","at":"struck","dur":.8,"arm":"R","times":1}])}, fx=[{"pulse":{"at":"struck","dur":2.4},"at":"struck","gain":.7}])
shot("machine", "machine", ["A powerful sound echoed through the ruins."], raw(pos(([0,5,9],[0,4,-10],50)), pos(([0,6,15],[0,4,-20],56)), "out"), fx=[{"song":{"at":0,"dur":3.4},"at":0,"gain":.65}])
shot("sura_chamber", "ocean", ["Sura answered."], raw(pos(([12,6,8],[0,3,-14],48)), pos(([8,5,4],[0,3,-16],52)), "out"), props=[{"type":"sura","at":[0,3,-16],"yaw":0,"scale":.95}], fx=[{"song":{"at":0,"dur":3.2},"at":0,"gain":.75}])

# 8 — FINAL SONG (3:15–3:45)
shot("ocean", "ocean", ["Its song travelled through the entire ocean."], raw(pos(([0,7,20],[0,2,-35],55)), pos(([0,10,32],[0,2,-45],60)), "out"), props=[{"type":"sura","at":[0,3,-28],"yaw":0,"scale":.85},{"type":"fish_school","at":[0,5,-10],"n":24}], fx=[{"song":{"at":0,"dur":4.0},"at":0,"gain":.7}])
shot("machine", "machine", ["The machine began to shake."], raw(pos(([0,8,10],[0,9,-18],50)), pos(([1,7,7],[0,9,-20],52)), "out"), fx=[{"shake":.12,"at":0,"dur":2.5,"gain":.75}])
shot("machine", "machine", ["The ancient gates slowly closed."], raw(pos(([0,7,8],[0,7,-25],48)), pos(([0,7,14],[0,7,-25],52)), "out"), fx=[{"sfx":"riser","at":0,"gain":.25}])
shot("machine", "machine", ["The water stopped falling."], raw(pos(([0,5,7],[0,5,-25],50)), pos(([0,5,11],[0,5,-25],52)), "out"), fx=[{"sfx":"song_wave","at":0,"gain":.3}])
shot("ocean", "ocean", ["And for the first time in thousands of years…"], raw(pos(([0,6,18],[0,2,-30],55)), pos(([0,8,26],[0,2,-38],58)), "out"), props=[{"type":"sura","at":[0,3,-30],"yaw":0,"scale":.8}])
shot("ocean", "ocean", ["The ocean became still."], raw(pos(([0,5,16],[0,1,-25],54)), pos(([0,6,22],[0,1,-32],56)), "out"), props=[{"type":"sura","at":[0,3,-30],"yaw":0,"scale":.8}])
shot("ocean", "ocean", [], raw(pos(([0,6,22],[0,1,-32],56)), pos(([0,7,28],[0,1,-36],58)), "out"), props=[{"type":"sura","at":[0,3,-30],"yaw":0,"scale":.8}], dur=9.0)

# 9 — FINAL MYSTERY (3:45–4:10)
shot("drowned_city", "ocean", ["But Kavi noticed something."], raw(pos(([3,4,7],[0,3,0],42)), pos(([2,3.8,6],[0,3,0],42))), {"kavi":k("tablet","surprised", hold={"type":"compass","arm":"R","pointDown":True}, do=[{"do":"look","at":"noticed","dur":1.2,"down":.35,"yaw":0},{"do":"point","at":"something","dur":1.0,"dir":"forward"}])})
shot("drowned_city", "ocean", ["The compass in his hand", "was no longer pointing toward the desert."], raw(pos(([1.8,3.9,4.8],[0,3.2,0],34)), pos(([1.2,3.6,4],[0,3.2,0],34)), "in"), {"kavi":k("tablet","surprised", hold={"type":"compass","arm":"R","pointDown":True})}, fx=[{"glint":"kavi","at":"compass","gain":.25,"gx":.03,"gy":1.28,"gz":.65,"size":46,"dur":.65,"halo":True}])
shot("abyss", "deep", ["It was pointing down."], raw(pos(([0,5,10],[0,0,-20],54)), pos(([0,1,4],[0,-2,-30],58)), "in"), {"kavi":k("center","surprised", base="float", hold={"type":"compass","arm":"R","pointDown":True}, do=[{"do":"look","at":0,"dur":1.5,"down":.55},{"do":"point","at":"pointing","dur":1.0,"dir":"down"}])})
shot("abyss", "deep", ["Far beneath the ocean floor."], raw(pos(([0,1,4],[0,-2,-30],58)), pos(([0,-2,-2],[0,-2,-40],60)), "in"))
shot("abyss", "deep", ["Toward something even older", "than the lost civilisation."], raw(pos(([0,-1,-4],[0,1,-38],56)), pos(([0,0,-10],[0,3,-40],54)), "out"))
shot("abyss", "deep", ["Something that had been sleeping", "beneath the sea."], raw(pos(([0,1,-12],[0,4,-38],50)), pos(([0,2,-18],[0,4,-40],48)), "in"), fx=[{"pulse":{"at":"sleeping","dur":2.6,"color":"#4bd9e8"},"at":"sleeping","gain":.35}])
shot("abyss", "deep", ["And then…"], raw(pos(([0,3,-20],[0,4,-40],44)), pos(([0,3,-24],[0,4,-41],42)), "in"), fx=[{"sfx":"night_hit","at":0,"gain":.3},{"pulse":{"at":0,"dur":1.4,"color":"#4bd9e8"},"at":0,"gain":.25}])
shot("abyss", "deep", ["It opened its eyes."], raw(pos(([0,4,-25],[0,4,-40],40)), pos(([0,4,-29],[0,4,-41],38)), "in"), fx=[{"eyeGlow":{"at":"opened","x":.5,"y":.5},"at":"opened","gain":.5},{"glint":[0,6.6,-34.1],"at":"opened","size":72,"dur":1.2,"halo":True,"color":"#cfffff","gain":.5},{"sfx":"song_wave","at":"opened","gain":.75}], out={"type":"fade","dur":.3})

# Cinematic framing pass: keep Kavi at a readable scale and let environments breathe.
def find_shot(text):
    for sh in shots:
        if any(text.lower() in l.lower() for l in sh.get("lines", [])):
            return sh
    raise KeyError(text)
def cam(on="kavi", size="medium", angle="eye", frm="front", move="push", amount=.10):
    return {"on": on, "shot": size, "angle": angle, "from": frm, "move": move, "amount": amount}
def setcam(text, camera): find_shot(text)["camera"] = camera
def setraw(text, fr, to, ease="inout"):
    find_shot(text)["camera"] = raw(pos(fr), pos(to), ease)

setcam("But Kavi had found", cam("kavi", "medium", "eye", "front-left", "push", .12))
setcam("Most people laughed", cam(["kavi", "elder"], "wide", "eye", "front", "push", .08))
setcam("And unlike every other", cam("kavi", "medium", "eye", "front-left", "push", .12))
setraw("That night, he followed", ([0,8,26],[0,4,-20],52), ([0,6,20],[0,4,-28],52), "out")
setcam("Behind a wall", cam("kavi", "full", "eye", "front-right", "push", .10))
setraw("He lowered a rope", ([9,7,17],[0,2,1],52), ([6,5,13],[0,1.5,1],52), "in")
setcam("Deeper than any well", cam("kavi", "full", "eye", "front-right", "push", .10))
setcam("Until the darkness", cam("kavi", "medium", "low", "front", "push", .12))
setcam("And beneath the desert", cam("kavi", "wide", "eye", "front", "pull", .12))
setraw("Was an ocean", ([0,5,20],[0,2,-20],55), ([0,8,30],[0,2,-30],58), "out")
setraw("An entire ocean", ([0,6,24],[0,2,-30],55), ([0,12,40],[0,2,-45],60), "out")
setcam("Glowing plants", cam("kavi", "wide", "eye", "front-left", "track-right", .12))
setcam("Kavi wasn't the first", cam("kavi", "medium", "eye", "front-right", "push", .10))
setcam("He was simply", cam("kavi", "medium", "eye", "front-left", "orbit-right", .08))
setcam("Then he heard", cam("kavi", "medium", "eye", "front", "push", .10))
setcam("He followed it", cam("kavi", "wide", "low", "front", "push", .10))
setraw("Its body glowed", ([12,5.5,4],[0,3,-13],46), ([10,5,2],[0,3,-13],48), "out")
setraw("It was blind", ([10,5,22],[0,3,-13],48), ([8,4.5,18],[0,3,-13],50), "out")
setcam("Then Kavi found", cam("kavi", "medium", "high", "front-right", "push", .10))
setcam("The tablet revealed", cam("kavi", "close", "eye", "front-left", "push", .08))
setcam("The ocean wasn't", cam("kavi", "wide", "low", "front-right", "push", .10))
setraw("An ancient machine was", ([0,7,14],[0,7,-24],48), ([0,6,11],[0,7,-25],50), "in")
setcam("Suddenly, the ground", cam("kavi", "medium", "eye", "front", "push", .12))
setraw("Stone towers collapsed", ([12,8,18],[0,4,-15],52), ([6,4,12],[0,2,-12],56), "in")
setraw("Sura charged", ([14,6,22],[0,3,-8],52), ([9,4.5,18],[0,2,-6],50), "out")
setraw("But the creature was", ([10,5,8],[0,3,-10],46), ([7,4.5,5],[0,3,-10],47), "in")
setraw("Its glowing markings", ([8,4,4],[0,3,-10],42), ([6,3.8,2],[0,3,-10],43), "in")
setcam("Kavi remembered", cam("kavi", "medium", "eye", "front-right", "push", .10))
setcam("The machine responded", cam("kavi", "medium", "eye", "front-left", "push", .10))
setcam("He pulled the ancient", cam("kavi", "close", "eye", "front-right", "push", .08))
setcam("And suddenly", cam("kavi", "close", "eye", "front", "push", .06))
setcam("He placed the shell", cam("kavi", "medium", "high", "front-left", "push", .08))
setraw("Sura answered", ([12,6,12],[0,3,-12],48), ([8,5,8],[0,3,-12],52), "out")
setcam("But Kavi noticed", cam("kavi", "medium", "eye", "front-right", "push", .10))
setcam("The compass in his hand", cam("kavi", "medium", "eye", "front-right", "push", .06))
setcam("It was pointing down", cam("kavi", "wide", "low", "front", "crane-down", .12))

# Sura must read as a gigantic, luminous presence rather than a distant prop.
sura_layout = {
    "He followed it": ([0,3.1,-14], 1.25, None),
    "Its body glowed": ([0,3.2,-13], 1.45, None),
    "It was blind": ([0,3.2,-13], 1.45, None),
    "And the creature's song": ([0,3,-18], .90, None),
    "Sura charged": ([0,3.1,-10], 1.30, {"at":0,"to":[0,1,-2],"dur":2.5}),
    "But the creature was": ([0,3.2,-10], 1.40, None),
    "Its glowing markings": ([0,3.2,-10], 1.40, None),
    "Sura answered": ([0,3.2,-12], 1.40, None),
    "Its song travelled": ([0,3,-24], 1.20, None),
    "And for the first time": ([0,3,-26], 1.10, None),
    "The ocean became still": ([0,3,-26], 1.10, None),
}
for text, (at, scale, move) in sura_layout.items():
    for p in find_shot(text).get("props", []):
        if p.get("type") == "sura":
            p["at"], p["scale"] = at, scale
            if move: p["move"] = move

# Break the long silent descents/reveals into purposeful camera shots.
def insert_after(anchor_text, new_shots):
    anchor = find_shot(anchor_text)
    anchor["hold"] = .5
    i = shots.index(anchor) + 1
    shots[i:i] = new_shots
insert_after("Deeper than any well", [
    {"set":"cavern","mood":"cavern","lines":[],"camera":raw(pos(([4,2,12],[0,0,-10],52)),pos(([2,0,8],[0,-2,-20],54)),"out"),"dur":5.5},
    {"set":"cavern","mood":"cavern","lines":[],"camera":raw(pos(([0,0,8],[0,0,-25],56)),pos(([0,2,14],[0,0,-35],58)),"out")},
])
insert_after("Was an ocean", [
    {"set":"ocean","mood":"ocean","lines":[],"camera":raw(pos(([0,4,18],[0,1,-25],55)),pos(([0,6,26],[0,1,-35],58)),"out"),"dur":6.0},
    {"set":"ocean","mood":"ocean","lines":[],"camera":raw(pos(([0,8,30],[0,1,-40],58)),pos(([0,11,38],[0,1,-50],60)),"out")},
])
insert_after("He was simply", [
    {"set":"drowned_city","mood":"ocean","lines":[],"camera":raw(pos(([8,5,14],[0,3,-15],52)),pos(([5,4,10],[0,3,-25],54)),"out")},
])
# Replace the final calm hold with two purposeful, continuously moving compositions.
find_shot("The ocean became still")["hold"] = .3
calm = [sh for sh in shots if sh.get("set") == "ocean" and not sh.get("lines")][-1]
i = shots.index(calm)
shots[i:i+1] = [
    {"set":"ocean","mood":"ocean","lines":[],"camera":raw(pos(([0,6,22],[0,2,-30],56)),pos(([0,8,28],[0,2,-36],58)),"out"),"dur":5.4,"props":[{"type":"sura","at":[0,3,-26],"yaw":0,"scale":1.10},{"type":"fish_school","at":[0,5,-12],"n":18}]},
    {"set":"ocean","mood":"ocean","lines":[],"camera":raw(pos(([0,8,28],[0,2,-36],58)),pos(([0,10,36],[0,2,-42],60)),"out"),"props":[{"type":"sura","at":[0,3,-26],"yaw":0,"scale":1.10}]},
]

story = {"title":"The Sea Beneath the Sand", "logline":"A young mapmaker follows an impossible coastline into a drowned world and discovers what sleeps beneath it.", "fps":24, "width":1280, "height":720, "lead":0, "tail":.35, "seed":17,
 "style":{"captions":True,"directRender":True,"shadows":False,"caption":{"size":31,"y":.855,"anim":"none","uppercase":False,"color":"#ffffff","highlight":"#8ff7f2","stroke":7,"shadow":True},"saturate":1.12,"contrast":1.05,"brightness":1.0,"vignette":.34,"progress":False,"cutSfx":False,"blurSamples":6},
 "cast":cast,"shots":shots}
(P/"story.json").write_text(json.dumps(story, indent=2), encoding="utf-8")
print(f"wrote {len(shots)} shots, {sum(len(s['lines']) for s in shots)} caption lines")
