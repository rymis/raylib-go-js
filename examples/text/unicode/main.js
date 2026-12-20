// Port of the raylib-go example: text/unicode/main.go, unicode.go.

const $exampleDir = process.argv.at(-1).replace(/[^/\\]*$/, "");
const $asset = path => !path || /^(?:[A-Za-z]:|[/\\])/.test(path) ? path : $exampleDir + path;
const $copy = value => value === null || typeof value !== "object" ? value : Array.isArray(value) ? value.map($copy) : Object.fromEntries(Object.entries(value).map(([key, item]) => [key, $copy(item)]));
const $runecount = text => Array.from(text).length;

/*******************************************************************************************
*
*   raylib [text] example - Unicode
*
*   Example originally created with raylib 2.5, last time updated with raylib 4.0
*
*   Example contributed by Vlad Adrian (@demizdor) and reviewed by Ramon Santamaria (@raysan5)
*
*   Example licensed under an unmodified zlib/libpng license, which is an OSI-certified,
*   BSD-like license that allows static linking with closed source software
*
*   Copyright (c) 2019-2024 Vlad Adrian (@demizdor) and Ramon Santamaria (@raysan5)
*
********************************************************************************************/
const screenWidth = 800;
const screenHeight = 450;
const emojiPerWidth = 8;
const emojiPerHeight = 4;
const MeasureState = 0;
const DrawState = 1;
// Arrays that holds the random emojis
const emoji = Array.from({
  length: 32
}, () => ({
  index: 0,
  message: 0,
  color: {
    R: 0,
    G: 0,
    B: 0,
    A: 0
  }
}));
let hovered = -1;
let selected = -1;
function main() {
  SetConfigFlags(FlagMsaa4xHint | FlagVsyncHint);
  InitWindow(screenWidth, screenHeight, "raylib [text] example - unicode");
  const fontDefault = LoadFont($asset("resources/dejavu.fnt"));
  const fontAsian = LoadFont($asset("resources/noto_cjk.fnt"));
  const fontEmoji = LoadFont($asset("resources/symbola.fnt"));
  let hoveredPos = {
    X: 0,
    Y: 0
  };
  let selectedPos = {
    X: 0,
    Y: 0
  };
  RandomizeEmoji();
  SetTargetFPS(60);
  while (!WindowShouldClose()) {
    if (IsKeyPressed(KeySpace)) {
      RandomizeEmoji();
    }
    if (IsMouseButtonPressed(MouseButtonLeft) && hovered !== -1 && hovered !== selected) {
      selected = hovered;
      selectedPos = $copy(hoveredPos);
    }
    const mouse = GetMousePosition();
    const position = {
      X: 28.8,
      Y: 10.0
    };
    hovered = -1;
    BeginDrawing();
    ClearBackground(RayWhite);
    for (let i = 0; i < emojiPerWidth * emojiPerHeight; i++) {
      const txt = emojiCodepoints.slice(emoji[i].index, emoji[i].index + 4);
      const emojiRect = {
        X: position.X,
        Y: position.Y,
        Width: fontEmoji.BaseSize,
        Height: fontEmoji.BaseSize
      };
      if (!CheckCollisionPointRec(mouse, emojiRect)) {
        let col = Fade(LightGray, 0.4);
        if (selected === i) {
          col = $copy(emoji[i].color);
        }
        DrawTextEx(fontEmoji, txt, position, fontEmoji.BaseSize, 1.0, col);
      } else {
        DrawTextEx(fontEmoji, txt, position, fontEmoji.BaseSize, 1.0, emoji[i].color);
        hovered = i;
        hoveredPos = $copy(position);
      }
      if (i !== 0 && i % emojiPerWidth === 0) {
        position.Y += fontEmoji.BaseSize + 24.25;
        position.X = 28.8;
      } else {
        position.X += fontEmoji.BaseSize + 28.8;
      }
    }
    if (selected !== -1) {
      const message = emoji[selected].message;
      const horizontalPadding = 20;
      const verticalPadding = 30;
      let font = fontDefault;
      if (messages[message].language === "Chinese" || messages[message].language === "Korean" || messages[message].language === "Japanese") {
        font = fontAsian;
      }
      let sz = MeasureTextEx(font, messages[message].text, font.BaseSize, 1.0);
      if (sz.X > 300) {
        sz.Y *= sz.X / 300;
        sz.X = 300;
      } else if (sz.X < 160) {
        sz.X = 160;
      }
      const msgRect = {
        X: selectedPos.X - 38.8,
        Y: selectedPos.Y,
        Width: 2 * horizontalPadding + sz.X,
        Height: 2 * verticalPadding + sz.Y
      };
      msgRect.Y -= msgRect.Height;
      let a = {
        X: selectedPos.X,
        Y: msgRect.Y + msgRect.Height
      };
      let b = {
        X: a.X + 8,
        Y: a.Y + 10
      };
      const c = {
        X: a.X + 10,
        Y: a.Y
      };
      if (msgRect.X < 10) {
        msgRect.X += 28;
      }
      if (msgRect.Y < 10) {
        msgRect.Y = selectedPos.Y + 84;
        a.Y = msgRect.Y;
        c.Y = a.Y;
        b.Y = a.Y - 10;
        [a, b] = [$copy(b), $copy(a)];
      }
      if (msgRect.X + msgRect.Width > screenWidth) {
        msgRect.X -= msgRect.X + msgRect.Width - screenWidth + 10;
      }
      DrawRectangleRec(msgRect, emoji[selected].color);
      DrawTriangle(a, b, c, emoji[selected].color);
      const textRect = {
        X: msgRect.X + horizontalPadding / 2,
        Y: msgRect.Y + verticalPadding / 2,
        Width: msgRect.Width - horizontalPadding,
        Height: msgRect.Height
      };
      DrawTextBoxed(font, messages[message].text, textRect, font.BaseSize, 1.0, true, White);
      const size = messages[message].text?.length ?? 0;
      const length = $runecount(messages[message].text);
      const info = `${messages[message].language} ${Math.trunc(length)} characters ${Math.trunc(size)} bytes`;
      sz = MeasureTextEx(GetFontDefault(), info, 10, 1.0);
      DrawText(info, textRect.X + textRect.Width - sz.X | 0, msgRect.Y + msgRect.Height - sz.Y - 2 | 0, 10, RayWhite);
    }
    DrawText("These emojis have something to tell you, click each to find out!", Math.trunc((screenWidth - 650) / 2), screenHeight - 40, 20, Gray);
    DrawText("Each emoji is a unicode character from a font, not a texture... Press [SPACEBAR] to refresh", Math.trunc((screenWidth - 484) / 2), screenHeight - 16, 10, Gray);
    EndDrawing();
  }
  UnloadFont(fontDefault);
  UnloadFont(fontAsian);
  UnloadFont(fontEmoji);
  CloseWindow();
}

// RandomizeEmoji fills the emoji array with random emoji (only those emojis present in fontEmoji)
function RandomizeEmoji() {
  [hovered, selected] = [-1, -1];
  const start = GetRandomValue(45, 360);
  for (let i = 0; i < emojiPerWidth * emojiPerHeight; i++) {
    emoji[i].index = GetRandomValue(0, 179) * 5;
    emoji[i].color = Fade(ColorFromHSV(start * (i + 1) % 360, 0.6, 0.85), 0.8);
    emoji[i].message = GetRandomValue(0, (messages?.length ?? 0) - 1 | 0);
  }
}

// Cache scalar metrics instead of touching the font's native glyph arrays.
const glyphMetrics = new WeakMap();
function metricsFor(font, codepoint) {
  let cache = glyphMetrics.get(font);
  if (!cache) glyphMetrics.set(font, cache = new Map());
  if (!cache.has(codepoint)) {
    const glyph = GetGlyphInfo(font, codepoint);
    const rect = GetGlyphAtlasRec(font, codepoint);
    cache.set(codepoint, {
      advance: glyph.AdvanceX || rect.Width,
      glyph,
      rect
    });
  }
  return cache.get(codepoint);
}

// DrawTextBoxed draws text using font inside rectangle limits
function DrawTextBoxed(font, text, rec, fontSize, spacing, wordWrap, tint) {
  DrawTextBoxedSelectable(font, text, rec, fontSize, spacing, wordWrap, tint, 0, 0, White, White);
}

// DrawTextBoxedSelectable draws text using font inside rectangle limits with support for text selection
function DrawTextBoxedSelectable(font, text, rec, fontSize, spacing, wordWrap, tint, selectStart, selectLength, selectTint, selectBackTint) {
  const length = (text?.length ?? 0) | 0;
  // TextOffsetY : Offset between lines (on line break '\n')
  // TextOffsetX : Offset X to next character to draw
  let textOffsetY = 0;
  let textOffsetX = 0;
  const scaleFactor = fontSize / font.BaseSize;
  let state = DrawState;
  if (wordWrap) {
    state = MeasureState;
  }
  // StartLine : Index where to begin drawing (where a line begins)
  // EndLine : Index where to stop drawing (where a line ends)
  // LastK : Holds last value of the character position
  let startLine = -1;
  let endLine = -1;
  let lastk = -1;
  for (let [i, k] = [0, 0]; i < length; [i, k] = [i + 1, k + 1]) {
    const codepoint = text.codePointAt(i);
    const codepointByteCount = codepoint > 0xffff ? 2 : 1;
    i += codepointByteCount - 1;
    let glyphWidth = 0;
    if (codepoint !== 10) {
      glyphWidth = metricsFor(font, codepoint).advance * scaleFactor;
      if (i + 1 < length) {
        glyphWidth = glyphWidth + spacing;
      }
    }
    if (state === MeasureState) {
      if (codepoint === 32 || codepoint === 9 || codepoint === 10) {
        endLine = i;
      }
      if (textOffsetX + glyphWidth > rec.Width) {
        if (endLine < 1) {
          endLine = i;
        }
        if (i === endLine) {
          endLine -= codepointByteCount;
        }
        if (startLine + codepointByteCount === endLine) {
          endLine = i - codepointByteCount;
        }
        state = 1 - state;
      } else if (i + 1 === length) {
        endLine = i;
        state = 1 - state;
      } else if (codepoint === 10) {
        state = 1 - state;
      }
      if (state === DrawState) {
        textOffsetX = 0;
        i = startLine;
        glyphWidth = 0;
        [lastk, k] = [k - 1, lastk];
      }
    } else {
      if (codepoint === 10) {
        if (!wordWrap) {
          textOffsetY += (font.BaseSize + Math.trunc(font.BaseSize / 2)) * scaleFactor;
          textOffsetX = 0;
        }
      } else {
        if (!wordWrap && textOffsetX + glyphWidth > rec.Width) {
          textOffsetY += (font.BaseSize + Math.trunc(font.BaseSize / 2)) * scaleFactor;
          textOffsetX = 0;
        }
        if (textOffsetY + font.BaseSize * scaleFactor > rec.Height) {
          break;
        }
        let isGlyphSelected = false;
        if (selectStart >= 0 && k >= selectStart && k < selectStart + selectLength) {
          DrawRectangleRec({
            X: rec.X + textOffsetX - 1,
            Y: rec.Y + textOffsetY,
            Width: glyphWidth,
            Height: font.BaseSize * scaleFactor
          }, selectBackTint);
          isGlyphSelected = true;
        }
        if (codepoint !== 32 && codepoint !== 9) {
          let col = $copy(tint);
          if (isGlyphSelected) {
            col = $copy(selectTint);
          }
          const pos = {
            X: rec.X + textOffsetX,
            Y: rec.Y + textOffsetY
          };
          DrawTextEx(font, String.fromCodePoint(codepoint), pos, fontSize, 0, col);
        }
      }
      if (wordWrap && i === endLine) {
        textOffsetY += (font.BaseSize + Math.trunc(font.BaseSize / 2)) * scaleFactor;
        textOffsetX = 0;
        startLine = endLine;
        endLine = -1;
        glyphWidth = 0;
        selectStart += lastk - k;
        k = lastk;
        state = 1 - state;
      }
    }
    textOffsetX += glyphWidth;
  }
}

// String containing 180 emoji codepoints separated by a '\0' char
const emojiCodepoints = "🌀\u0000😀\u0000😂\u0000🤣\u0000�" + "��" + "�\u0000😆\u0000😉\u0000" + "😋\u0000😎\u0000😍\u0000😘\u0000😗\u0000���" + "�\u0000😚\u0000🙂\u0000" + "🤗\u0000🤩\u0000🤔\u0000🤨\u0000😐\u0000���" + "�\u0000😶\u0000🙄\u0000" + "😏\u0000😣\u0000😥\u0000😮\u0000🤐\u0000���" + "�\u0000😪\u0000😫\u0000" + "😴\u0000😌\u0000😛\u0000😝\u0000🤤\u0000���" + "�\u0000😕\u0000🙃\u0000" + "🤑\u0000😲\u0000🙁\u0000😖\u0000😞\u0000���" + "�\u0000😤\u0000😢\u0000" + "😭\u0000😦\u0000😩\u0000🤯\u0000😬\u0000���" + "�\u0000😱\u0000😳\u0000" + "🤪\u0000😵\u0000😡\u0000😠\u0000🤬\u0000���" + "�\u0000🤒\u0000🤕\u0000" + "🤢\u0000🤮\u0000🤧\u0000😇\u0000🤠\u0000���" + "�\u0000🤭\u0000🧐\u0000" + "🤓\u0000😈\u0000👿\u0000👹\u0000👺\u0000���" + "�\u0000👻\u0000👽\u0000" + "👾\u0000🤖\u0000💩\u0000😺\u0000😸\u0000���" + "�\u0000😻\u0000😽\u0000" + "🙀\u0000😿\u0000🌾\u0000🌿\u0000🍀\u0000���" + "�\u0000🍇\u0000🍓\u0000" + "🥝\u0000🍅\u0000🥥\u0000🥑\u0000🍆\u0000���" + "�\u0000🥕\u0000🌽\u0000" + "🌶\u0000🥒\u0000🥦\u0000🍄\u0000🥜\u0000���" + "�\u0000🍞\u0000🥐\u0000" + "🥖\u0000🥨\u0000🥞\u0000🧀\u0000🍖\u0000���" + "�\u0000🥩\u0000🥓\u0000" + "🍔\u0000🍟\u0000🍕\u0000🌭\u0000🥪\u0000���" + "�\u0000🌯\u0000🥙\u0000" + "🥚\u0000🍳\u0000🥘\u0000🍲\u0000🥣\u0000���" + "�\u0000🍿\u0000🥫\u0000" + "🍱\u0000🍘\u0000🍝\u0000🍠\u0000🍢\u0000���" + "�\u0000🍡\u0000🥟\u0000" + "🥡\u0000🍦\u0000🍪\u0000🎂\u0000🍰\u0000���" + "�\u0000🍫\u0000🍯\u0000" + "🍼\u0000🥛\u0000🍵\u0000🍶\u0000🍾\u0000���" + "�\u0000🍻\u0000🥂\u0000" + "🥃\u0000🥤\u0000🥢\u0000👁\u0000👅\u0000���" + "�\u0000💋\u0000💘\u0000" + "💓\u0000💗\u0000💙\u0000💛\u0000🧡\u0000���" + "�\u0000🖤\u0000💝\u0000" + "💟\u0000💌\u0000💤\u0000💢\u0000💣\u0000";
const messages = [{
  text: "Falsches Üben von Xylophon" + "musik quäl" + "t jeden größeren Zwerg",
  language: "German"
}, {
  text: "Beiß nicht in die Hand, di" + "e dich füt" + "tert.",
  language: "German"
}, {
  text: "Außerordentliche Übel erf" + "ordern auß" + "erordentliche Mittel.",
  language: "German"
}, {
  text: "Կրնամ ապակի ու�" + "�ել և ի" + "նծի անհանգիստ չըներ",
  language: "Armenian"
}, {
  text: "Երբ որ կացինը ե" + "կաւ ան�" + "�առ, ծառերը ասաց" + "ին... «Կ" + "ոտը մերոնցից է:»",
  language: "Armenian"
}, {
  text: "Գառը՝ գարնան, ձ" + "իւնը՝ �" + "�մռան",
  language: "Armenian"
}, {
  text: "Jeżu klątw, spłódź Fin" + "om część" + " gry hańb!",
  language: "Polish"
}, {
  text: "Dobrymi chęciami jest piek" + "ło wybruko" + "wane.",
  language: "Polish"
}, {
  text: "Îți mulțumesc că ai ale" + "s raylib.\nȘ" + "i sper să ai o zi bună!",
  language: "Romanian"
}, {
  text: "Эх, чужак, общи�" + "� съём " + "цен шляп (юфть) вдрызг!",
  language: "Russian"
}, {
  text: "Я люблю raylib!",
  language: "Russian"
}, {
  text: "Молчи, скрывай�" + "�я и таи" + "\nИ чувства и меч" + "ты свои " + "–\nПускай в душе" + "вной гл�" + "�бине\nИ всходят " + "и зайду�" + "� оне\nКак звезды" + " ясные в" + " ночи-\nЛюбуйся и" + "ми – и м" + "олчи.",
  language: "Russian"
}, {
  text: "Voix ambiguë d’un cœur " + "qui au zép" + "hyr préfère les jattes de kiwi",
  language: "French"
}, {
  text: "Benjamín pidió una bebida" + " de kiwi y " + "fresa; Noé, sin vergüenza," + " la más ex" + "quisita champaña del menú.",
  language: "Spanish"
}, {
  text: "Ταχίστη αλώπηξ" + " βαφής " + "ψημένη γη, δρασ�" + "�ελίζε�" + "� υπέρ νωθρού κυνός",
  language: "Greek"
}, {
  text: "Η καλύτερη άμυ�" + "�α είν" + "αι η επίθεση.",
  language: "Greek"
}, {
  text: "Χρόνια και ζαμάνια!",
  language: "Greek"
}, {
  text: "Πώς τα πας σήμερα;",
  language: "Greek"
}, {
  text: "我能吞下玻璃而不伤身体。",
  language: "Chinese"
}, {
  text: "你吃了吗？",
  language: "Chinese"
}, {
  text: "不作不死。",
  language: "Chinese"
}, {
  text: "最近好吗？",
  language: "Chinese"
}, {
  text: "塞翁失马，焉知非福。",
  language: "Chinese"
}, {
  text: "千军易得, 一将难求",
  language: "Chinese"
}, {
  text: "万事开头难。",
  language: "Chinese"
}, {
  text: "风无常顺，兵无常胜。",
  language: "Chinese"
}, {
  text: "活到老，学到老。",
  language: "Chinese"
}, {
  text: "一言既出，驷马难追。",
  language: "Chinese"
}, {
  text: "路遥知马力，日久见人心",
  language: "Chinese"
}, {
  text: "有理走遍天下，无理寸步难行。",
  language: "Chinese"
}, {
  text: "猿も木から落ちる",
  language: "Japanese"
}, {
  text: "亀の甲より年の功",
  language: "Japanese"
}, {
  text: "うらやまし  思ひ切る時  猫の恋",
  language: "Japanese"
}, {
  text: "虎穴に入らずんば虎子を得ず。",
  language: "Japanese"
}, {
  text: "二兎を追う者は一兎をも得ず。",
  language: "Japanese"
}, {
  text: "馬鹿は死ななきゃ治らない。",
  language: "Japanese"
}, {
  text: "枯野路に　影かさなりて　わかれけり",
  language: "Japanese"
}, {
  text: "繰り返し麦の畝縫ふ胡蝶哉",
  language: "Japanese"
}, {
  text: "아득한 바다 위에 갈" + "매기 두엇 " + "날아 돈다.\n너훌너훌 " + "시를 쓴다." + " 모르는 나라 글자다." + "\n널따란 하" + "늘 복판에 나도 같이 시를 쓴다.",
  language: "Korean"
}, {
  text: "제 눈에 안경이다",
  language: "Korean"
}, {
  text: "꿩 먹고 알 먹는다",
  language: "Korean"
}, {
  text: "로마는 하루아침에 �" + "��루어진 것이" + " 아니다",
  language: "Korean"
}, {
  text: "고생 끝에 낙이 온다",
  language: "Korean"
}, {
  text: "개천에서 용 난다",
  language: "Korean"
}, {
  text: "안녕하세요?",
  language: "Korean"
}, {
  text: "만나서 반갑습니다",
  language: "Korean"
}, {
  text: "한국말 하실 줄 아세요?",
  language: "Korean"
}];
main();
