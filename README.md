# עיר החסד — City of Kindness v3.1

עולם פתוח חי בסגנון דמויות ילדים ואנשים ממשיות יותר זזות: הולכים בעיר צבעונית, מצלמה עוקבת,
תושבים מסתובבים ומדברים, אוטובוס נוסע, מזרקה, פרפרים ופרחים.
משימות חסד בעולם עצמו: ליווי סבתא במעבר חציה, סל אוכל לשכן, כיבוד אב ואם ועוד.
יהלומי חסד משדרגים את הבית — והשדרוגים מופיעים בעיר (גינה, כלב שהולך אחריך, פינה להורים).
בלי אלימות, בלי סימנים דתיים, בלי צ'אט חופשי לילדים. יהלומים וירטואליים בלבד.

שליטה: WASD/חצים, Shift ריצה, רווח קפיצה, E לעזור; בטלפון ג'ויסטיק וכפתורים.

הרצה: `npm start` · בדיקה: `npm test`

גרסה 0.3: תנועה חלקה עם האצה/האטה, מצלמה עם מבט קדימה, מסלול נקודות למשימה, מוזיקה רגועה וצלילי הצלחה, אוטובוס שעוצר לאנשים בכביש, דמות שגדלה עם הגיל, עצירה כשהתפריט פתוח, ומיקומי משימות בטוחים מחוץ לבניינים ולכביש.

גרסה 0.4: דמויות ממשיות יותר — פנים עם עיניים/אישונים/מצמוץ/נמשים, שיער במגוון סגנונות (קוקו, תלתלים, גולגול, קוצים), בגדים עם צווארון/רוכסן/כיס/נעליים עם שרוכים, פרופורציות ילדים שמשתנות עם הגיל, אנימציית הליכה/ריצה עם ברכיים ומרפקים, נפנוף וקפיצה. עולם פתוח אינסופי: ככל שמתקדמים נוצרים צ'אנקים חדשים עם שכונות חדשות (בתים, רחובות, כיכר, עצים, תושבים ילדים ומבוגרים) ומשימת חסד חדשה בכל שכונה — פרחים/סל טוב/ספרים לילדים/ליווי יד ביד — עם יהלומים שגדלים עם המרחק.

גרסה 0.6: שדרוג גרפיקה מלא — טקסטורות פרוצדורליות מצוירות בקנבס (דשא, טיח/לבנים, אבן, עץ, אספלט, רעפים), בתים מעוגלים עם גגות רעפים, חלונות עם וילונות/השתקפות/תריסים, סככות מפוספסות, דלתות עץ, שלטים תלויים, אדניות פרחים, גפנים ועשן ארובה; דמויות גדולות ואהובות יותר על המסך עם מצלמה קרובה, פנים יפות וחיוך טבעי קטן בלי שיני ארנב, ודמות גדולה בדף הבית; עצים עם עלווה שכבתית, מזרקה מדורגת עם טיפות וקשת, שבילים ודשא מפורטים, שכבות פרלקס (שמש, עננים, קו רקיע, הרים, גבעות), עלי כותרת וגחליליות/ניצוצות, צללים רכים, זוהר יום, וינייט ודירוג צבע חם. גישה חינמית: 100% קנבס פרוצדורלי, בלי נכסים חיצוניים ובלי חומר מוגן בזכויות יוצרים. כל המשחקיות/המשימות/העולם האינסופי והשמירה הקיימת נשמרו.

גרסה 0.6: תיקון אמינות וביצועים — פוליפיל roundRect לדפדפנים ישנים, מסך התאוששות במקום קיפאון, כפתור כניסה דביק ונגיש גם במסך נמוך, לחיצה/נגיעה על מקום בעיר כדי ללכת אליו, סינון ציור מחוץ למסך ואיכות אדפטיבית לטלפונים. גרפיקה עשירה יותר: קשת בענן, שער לבבות, דוכני שוק החסד, בריכת ברווזים וקנים, כדורים פורחים ועלווה קדמית ליצירת עומק קולנועי.

גרסה 0.7: תיקון דחוף — מניעת קיפאון (לולאת משחק שמתוזמנת קודם + watchdog שמאתחל ומחזיר מצלמה לדמות + מצב בטוח באיכות נמוכה במקום מסך קפוא), הדמות תמיד נראית מעל הבניינים עם טבעת וסמן, תנועה מתוקנת (לחיצה ליעד מחוץ לבניינים, זיהוי היתקעות והחלקה סביב מכשול, ניקוי מקשים באיבוד פוקוס, חצים/רווח בלי גלילה), וביצועים (ציור רק מה שבמסך, DPR מוגבל, איכות אדפטיבית אמיתית, עדכון HUD/מינימפה בתדירות נמוכה).

גרסה 0.8: באנר ה־watchdog הוסר לגמרי — אין יותר הודעת "משהו נתקע בטעינת העיר" ואין כפתור טעינה מחדש על המסך. ההתאוששות שקטה בלבד (מצב בטוח באיכות נמוכה + החזרת מצלמה לדמות), והשרת שולח no-store כדי שגרסה ישנה לא תישאר במטמון.

גרסה 0.9: הדמויות בעיר הוקטנו ב־50% בדיוק (חצי מהגודל הקודם) ועוצבו מחדש בפרופורציות מציאותיות ויפות — ראש ביחס טבעי לגוף (ילד ~1/5, מבוגר ~1/7.4), כתפיים וגוף צרים וטבעיים, עיניים שקדיות בגודל טבעי, לחיים עדינות, קפלי בד במקום נקודות, נעליים וידיים בפרופורציה. טבעת השחקן, סמן המשימה והכלב הוקטנו בהתאם. דמות דף הבית נשארת גדולה לתצוגה.
בנוסף ב־0.9: בתים ועצים מציאותיים ומרהיבים, לא מרובעים — קירות עם לוחות/מרקם והצללת גג, רעפים בודדים בשורות מעוקלות, חלונות עם קשת עליונה, שביל אבני מדרך, גדרות חיות מעוגלות ודשא; עצים עם עלים בודדים בעלי עורק מרכזי, אור שמש מלמעלה וצל מתחת, אור מנומר על הקרקע, גפנים תלויות וקן ציפור.

גרסה 1.0: תוויות שמות וסימן המשימה הורחקו מהראש והשיער, סמן השחקן לא מכסה את התווית, נוספו נפח פנים ותפרי בגד לדמויות, אבני פינה מעוגלות ואור מרפסת ואדנית מעוקלת לבתים, וצללית צמרת טבעית לא סימטרית וקשר גזע לעצים. עדיין קנבס 2.5D מסוגנן — לא תלת־ממד פוטוריאליסטי.


## v2.6 minor
- אני label + pink triangle fade/hide together when the player is hidden behind a market stall or other scenery — they never float over the apples. Partial cover fades gradually.
- המורה/סבא (and all NPC) labels are never covered by the stall apple/produce row or by foreground balloons: both are registered as label blockers, so labels shift slightly or hide instead of sitting under them.
- Quest card steps to the other side of the screen when it would overlap the fountain top, and fades if no clean side exists (narrow screens); it returns to its default side when clear.

## v2.5 polish
- אני label always tight above the player head (label bottom headTop-18, pink triangle headTop-17..-3, head below), even in the spawn cluster: it is placed first, never displaced or faded, and other labels hide rather than touch it.
- All building/market/bus/neighborhood signs are deferred to one collision-free pass: signs never overlap each other, the topbar/HUD, hint, minimap, mission card/banner or quest arrow; edge signs (גינה/בית/חנות/שוק החסד/מרפאה) are clamped fully inside the screen and readable, or hidden if mostly offscreen / no clean spot near their building. Duplicate signs show one readable copy.
- NPC labels hide when the head is hidden behind scenery (fountain, stall, pillars) — no floating המורה/המוכר.
- Move hint is persistent and clearly dismissible (✕ button); it also disappears on first walk, which the hint text itself explains — no unexplained 7-second vanishing.

## v2.4 label/HUD polish
- Cluster labels move at most 26px sideways / 14px up from their own head — never far above/right, never over the שוק החסד stall sign, balloons or speech bubbles, never clipped at the top edge; if no clean spot exists near the head the label hides instead of floating (סבא/אני fixed).
- Labels never sit under the top menu/HUD/minimap: HUD element rects are converted to world zones each frame and labels fade/hide when their head/label is under a HUD zone.
- Mission card, logo pill and minimap no longer overlap: minimap moved bottom-left, quest card below the (possibly wrapped) topbar, toast clear of both.
- Bottom hint bar is an opaque pill above the scenery (z-index 35, white border), sized clear of the minimap and quest-arrow pill.
- Player אני label sits close above the head like NPC labels, marker triangle tight between label and head.
- Edge building signs (מרפאה etc.) are redrawn above foreground foliage and clamped inside the screen — never covered or clipped.

## v2.3 minor polish
- Name labels hide/fade when an NPC is behind scenery (houses, trees, lamps, fountain, heart gate, market stalls, bus) or at the screen edge — no floating המורה/המוכר labels over the fountain/pillars and no clipped אבא/סבא labels at the bottom. Player label stays visible.
- Tight-cluster labels use a wider horizontal search plus one staggered row with a thin stem to their own head; unavoidable severe overlap fades instead of stacking.
- Accessory caps (atlas + procedural) sit lower on the head, overlapping hair instead of hovering.
- Mission card moved clear of the top-right עיר החסד logo pill (topbar z-index above quest card).

## v2.2 defect fixes
- Start + החלפת דמות panels fully fit 1920×809 and short mobile screens (dvh sizing, flex column, no scroll): green נכנסים לעיר / חזרה לעיר button fully visible, compact preview/cards/age ladder.
- Name labels anchored directly above each character's actual head (measured atlas head offset: boys 12.4%, girls 21.5% down the sprite); collision nudging is horizontal only, max 26px — labels never drift up onto market stalls/trees. Every drawn NPC (incl. blue-shirt מיה) gets a label; speech bubbles stay attached.
- HUD distance and quest-arrow distance use one rounded value computed once per frame and update in the same frame — identical every frame.
- Quest arrow + distance sit on an opaque dark pill, legible over stall signs/apples.
- Player/NPC accessory (cap/bow/headband/star) anchored to the actual head top inside the depth pass — no floating arc near the label.
- Empty atlas sprites avoided: old5–old7 are blank and old4 walk/cheer are blank, so old men map to old0–old3 and old women use bobbing old4 stand — no invisible NPC with a floating label.

## v2.1 defect fixes
- Depth sorting by sprite base/feet for player, NPCs, trees, buildings, lamps, fountain, heart gate, market stalls and bus — characters no longer stand on tree canopies.
- Labels/mission markers attached to heads, drawn after the depth pass with speech-bubble collision avoidance; HUD and quest-arrow distance share one calculation.
- Character descriptions corrected to the actual atlas shirt/pants colors; caps/bows/headbands/star accessories distinguish the 8 selectable characters; NPC sprite variants mapped per character.
- Compact start/character panels (no sticky enter button obscuring the girls row), large preview drawn in both panels, harmonized tree/lamp/van/flower scale and ground texture.

## v2.0 real graphics
- Real CC0 Kenney graphics atlas (`assets/city-atlas.webp`, 701 KB): suburban houses, commercial buildings, nature trees/flowers, street lamp, van/cars, dog, boy/girl character sprites. See `assets/CREDITS.md`.
- 8 selectable cute child characters (boy/girl, different shirt/hair/skin), large preview, saved choice, in-game change button, age 5→18 growth, walk/cheer frames.
- Procedural fallback if atlas fails to load; in-game credits panel.


## v3.1 international graphics
- Rich layered sky: rainbow, fairytale castle silhouette, god-ray light shafts, horizon depth fog, sun/clouds/birds/mountains/skyline/hills parallax.
- Detailed houses/shops: striped awnings with scalloped edges, warm window glow, flower boxes, chimney smoke, stepping-stone paths, glowing lanterns; trees with blossom/fruit, hanging lanterns and dappled light.
- Festive plaza: bunting flags, string lights, confetti petals, fountain/heart gate/market stalls, textured roads/sidewalks, benches/planters/lamps/cars/bus.
- Characters: squash-and-stretch walk, idle breathing, cheer hearts/stars, warm rim glow, accessories; beautiful start hero scene with sky/rainbow/houses/trees behind the selected character.
- Assets: existing Kenney CC0 atlas (see assets/CREDITS.md) + painterly procedural layers. Free only. Honest limit: stylized 2.5D canvas, not Roblox 3D/photorealistic.


v3.1: Full Hebrew + English language toggle (saved, RTL/LTR) and mobile portrait fixes.
