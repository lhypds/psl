import meta from "./meta.json";
import { useEffect, useState } from "react";

// Everything this page says, in the three languages the gcc³ apps speak.
// Kept inside the page folder so psl stays a self-contained thing.
const STRINGS = {
  en: {
    // The English title is the one a search result carries, so it is kept
    // where the rest of the page's search metadata lives.
    title: meta.seo.title,
    tagline: "Prompt Script Language — an AI native language that lets you embed AI instructions in files written in other languages.",
    ledeBefore: "Wrap an instruction in ",
    ledeMiddle: " delimiters and it becomes a slot. The ",
    ledeAfter: " compiler fills the slot with code the model writes, in place, in the file you already have.",
    installCta: "Install psl",
    source: "Source on GitHub",
    docs: "Documentation",
    tryARun: "Try a run",
    compiler: {
      run: "run",
      reset: "reset",
      caption: "One run, one slot. Run it again until the file has none left.",
      slots: [
        "one-line doc comment for Fib, Go style",
        "fill in the iterative loop and return, using a and b",
      ],
    },
    syntax: "The whole syntax",
    syntaxNote: "That is all of it. No keywords, no imports, no config in the file. Whitespace inside the delimiters is optional, and a slot may span several lines.",
    rules: [
      {
        title: "It writes in your language",
        body: "The model is shown the whole file with the slot marked, so what comes back is written in the surrounding language and reuses the names already defined above it. A slot alone on its line is indented to that line's column.",
      },
      {
        title: "It stays out of real code",
        body: "C++'s std::cout, Rust's Foo::Bar, PHP's self::method — scope resolution always glues :: to an identifier, and a glued :: is never a delimiter. Existing code in the file keeps working the way it reads.",
      },
      {
        title: "One slot, one run",
        body: "Each run resolves the first remaining slot and writes it back into the file. The file is always a real file, never a half-generated draft, and you can stop and read it after any run.",
      },
      {
        title: "Pick a model per slot",
        body: "A bare :: xxx :: uses your default model. Name one in front of the instruction — :: gpt-5.6> xxx :: — and that slot alone goes to it.",
      },
      {
        title: "The name says the language",
        body: "A PSL file is fib.go.psl, bot.py.psl, Program.cs.psl — the extension in the middle is not decoration. C, C#, Go, JavaScript, Python, Rust, TypeScript and Macro PSL each have their own rules for which :: belong to the language; anything else compiles under the generic rules and says so.",
      },
      {
        title: "A slot that can look things up",
        body: "A slot is resolved once and frozen into the file, so an instruction that turns on a current fact is only as good as what the model remembers. Put web_search=on in a model's .pslrc section and it goes and looks — the model decides whether a slot needs a search, a second model does the searching, and every query and the pages it found go into the log.",
      },
    ],
    runtime: {
      title: "Python at runtime",
      intro: "psl run translates the PSL source into a Python file beside it, then runs that file. bot.py.psl stays untouched; bot.py is generated for Python to execute.",
      instruction: "give me a new greeting for iteration {i}",
      output: [
        "Hey there — first time around, and glad you came.",
        "Round two: still here, still pleased to see you.",
        "Third and last. Good to have you along.",
      ],
      outputNote: "Run it again and all three lines come back different.",
      facts: [
        {
          title: "A fresh value every time",
          body: "In Python, a slot is a runtime expression. If Python reaches it three times in a loop, psl resolves it three times and returns a new value on every iteration.",
        },
        {
          title: "Live values, full source context",
          body: "The instruction is evaluated as an f-string where it runs, so it sees current loop and function values. The model also receives the complete original source and the slot's exact position.",
        },
        {
          title: "Where a value belongs",
          body: "Use a runtime slot as an expression or as the whole contents of a string. A slot mixed with other string text, or placed in a comment, is rejected; use an f-string when it needs surrounding text.",
        },
        {
          title: "Whatever runs it, psl finds it",
          body: "The second extension picks the executor as well as the rules: a virtualenv for Python, node for JavaScript, tsx, bun or deno for TypeScript, go run, a temporary binary from cc or rustc. Arguments after -- belong to your program, not to psl.",
        },
      ],
      note: "The plain psl bot.py.psl command still compiles one slot into the source on each run. Python is the first language with live runtime slots; other languages keep compile-time slot semantics under psl run — all of their slots resolved in that one run, into the generated file beside the source.",
    },
    optionsTitle: "Giving a slot more to go on",
    options: [
      {
        flag: "--image",
        body: "Hand the slot something to look at — a screenshot, a mockup, a photo. Takes a file path, a data: URL or base64. PNG, JPEG, GIF and WebP.",
      },
      {
        flag: "--prompt",
        body: "Tell it what the file cannot: the API being called, what each parameter means, in what units. Pass a path instead of text and psl reads the file. It is context, never the instruction.",
      },
    ],
    toolsTitle: "Around the compiler",
    tools: [
      {
        title: "No config required",
        body: "With OPENAI_API_KEY or ANTHROPIC_API_KEY exported, psl works as it stands. Write a .pslrc when you want a different default, several models in one file, or an endpoint of your own — a section is just a name, a base_url and a key, so a local model is one section like any other.",
      },
      {
        title: "psl config",
        body: "Opens the .pslrc psl would actually read here, in your editor. With no config anywhere yet it writes the example out first, so the sections are already there and only the keys are blank; a typo is reported when you close the editor, not on your next compile.",
      },
      {
        title: "psl usage",
        body: "Every request psl makes is recorded. psl usage adds it up and prints what each model has spent — requests, input, output — heaviest first. The table goes to stdout and nothing else does, so it pipes straight into whatever reads tables.",
      },
      {
        title: "Everything it did, on the record",
        body: "Every request lands as a JSON line in ~/.psl/psl.log — model, tokens, the instruction, and any pages a slot searched. Your key is never in it, and neither are image bytes; it lives outside your repositories, so there is nothing to accidentally commit.",
      },
    ],

    installTitle: "Getting it",
    install: {
      body: "One line, and nothing to install alongside it. The installer takes the build for your platform from the latest release, checks it against the release's checksums — one it cannot verify is never installed — and puts psl on your PATH. No Go toolchain involved.",
      platformsLabel: "Platform",
      platforms: { unix: "macOS · Linux", windows: "Windows" },
      notes: {
        unix: "Goes to /usr/local/bin when you can write there, and ~/.local/bin otherwise, so no root is involved either way. Pass --prefix through the pipe to put it somewhere else.",
        windows: "Goes to %LOCALAPPDATA%\\Programs\\psl and onto your user PATH, so no administrator rights are needed. Open a new terminal afterwards for psl to be found.",
      },
      copy: "copy",
      copied: "copied",
      updateBody: "Keeps itself current from there. Every download is checked against the release's checksums — one it cannot verify is never installed, and a failed update leaves the working psl exactly where it was.",
    },
    usedTitle: "Where it is used",
    relatedName: "Pob →",
    relatedBody: "Desktop automation, driven by Macro PSL. The macros that operate an application are written with slots, so a step can say what to do instead of naming a coordinate.",
    releases: "Releases",
  },

  zh: {
    title: "psl — Prompt Script Language",
    tagline: "Prompt Script Language —— 一种 AI 原生语言，让你把 AI 指令直接写进用别的语言写成的文件里。",
    ledeBefore: "用 ",
    ledeMiddle: " 把一句指令包起来，它就成了一个槽。",
    ledeAfter: " 编译器会用模型写出的代码填上这个槽 —— 就地填，填在你本来那个文件里。",
    installCta: "安装 psl",
    source: "在 GitHub 查看源码",
    docs: "文档",
    tryARun: "跑一次看看",
    compiler: {
      run: "运行",
      reset: "重来",
      caption: "跑一次，填一个槽。再跑，直到文件里一个槽都不剩。",
      slots: [
        "给 Fib 写一行 Go 风格的文档注释",
        "用 a 和 b 补上迭代循环与返回",
      ],
    },
    syntax: "全部语法",
    syntaxNote: "就这些。没有关键字，没有 import，文件里也没有配置。分隔符里的空格可有可无，一个槽也可以跨好几行。",
    rules: [
      {
        title: "它用你的语言写",
        body: "模型看到的是整个文件，槽的位置被标了出来。所以写回来的代码是用周围那门语言写的，并且会复用上面已经定义好的名字。独占一行的槽，会按那一行的缩进对齐。",
      },
      {
        title: "它不碰真正的代码",
        body: "C++ 的 std::cout、Rust 的 Foo::Bar、PHP 的 self::method —— 作用域解析总是把 :: 紧贴在标识符上，而紧贴着的 :: 永远不是分隔符。文件里原有的代码，读起来还是原来那样。",
      },
      {
        title: "一次运行，一个槽",
        body: "每次运行只解析剩下的第一个槽，并把结果写回文件。文件始终是一个真正的文件，不会是生成到一半的草稿；任何一次运行之后你都可以停下来读它。",
      },
      {
        title: "按槽选模型",
        body: ":: xxx :: 用默认模型。在指令前写上模型名 —— :: gpt-5.6> xxx :: —— 就只有这一个槽交给它。",
      },
      {
        title: "文件名说出语言",
        body: "PSL 文件写作 fib.go.psl、bot.py.psl、Program.cs.psl —— 中间那个扩展名不是装饰。C、C#、Go、JavaScript、Python、Rust、TypeScript 和 Macro PSL 各有一套规则，判断哪些 :: 属于语言本身；其余语言按通用规则编译，并且会说明这一点。",
      },
      {
        title: "槽也可以去查",
        body: "槽只解析一次，答案就冻进文件里，所以一句关乎当下事实的指令，好不好全看模型还记得多少。在 .pslrc 的模型小节里写上 web_search=on，它就会去查 —— 要不要查由模型自己判断，查的活交给第二个模型，每一次检索和查到的页面都记进日志。",
      },
    ],
    runtime: {
      title: "Python 运行时",
      intro: "psl run 会把 PSL 源文件翻译成旁边的 Python 文件，再运行它。bot.py.psl 保持原样；交给 Python 执行的是生成的 bot.py。",
      instruction: "给第 {i} 次循环一个新的问候",
      output: [
        "你好呀 —— 第一次照面，很高兴见到你。",
        "第二轮了：还在这儿，依然高兴。",
        "第三次，也是最后一次。有你在真好。",
      ],
      outputNote: "再跑一次，这三行又会是三个新的句子。",
      facts: [
        {
          title: "每次执行，都是一个新值",
          body: "在 Python 里，槽是运行时表达式。循环走到它三次，psl 就解析三次，每轮都会返回一个新值。",
        },
        {
          title: "现场的值，完整的源码上下文",
          body: "指令会在执行位置按 f-string 求值，因此能拿到当时的循环变量和函数值。模型还会收到完整的原始源码，以及槽的准确行列位置。",
        },
        {
          title: "放在值该在的位置",
          body: "运行时槽可以直接作表达式，也可以占满整个字符串。槽和其他字符串文字混在一起，或放在注释里，都会被拒绝；需要周围文字时请用 f-string。",
        },
        {
          title: "该用什么跑，psl 自己去找",
          body: "第二个扩展名不只决定规则，也决定执行器：Python 用 virtualenv，JavaScript 用 node，TypeScript 用 tsx、bun 或 deno，Go 走 go run，C 和 Rust 用 cc 或 rustc 编成临时二进制。-- 之后的参数属于你的程序，不属于 psl。",
        },
      ],
      note: "普通的 psl bot.py.psl 仍然是编译时语义：每次把一个槽写回源文件。Python 是第一种拥有实时运行时槽的语言；其他语言在 psl run 下仍使用编译时槽 —— 它们的槽会在那一次运行里全部解析，写进源文件旁生成的文件。",
    },
    optionsTitle: "给一个槽更多线索",
    options: [
      {
        flag: "--image",
        body: "给这个槽一样可看的东西 —— 截图、设计稿、照片。接受文件路径、data: URL 或 base64。支持 PNG、JPEG、GIF 和 WebP。",
      },
      {
        flag: "--prompt",
        body: "告诉它文件里看不出来的事：调用的是什么 API、每个参数是什么意思、单位是什么。传路径而不是文字，psl 会去读那个文件。它是上下文，永远不是指令本身。",
      },
    ],
    toolsTitle: "编译器周围的东西",
    tools: [
      {
        title: "不写配置也能用",
        body: "环境里有 OPENAI_API_KEY 或 ANTHROPIC_API_KEY，psl 拿来就能用。想换默认模型、想在一个文件里放几个模型、想指向自己的服务端，再写 .pslrc —— 一个小节就是名字、base_url 和密钥，所以本地模型也不过是普通的一节。",
      },
      {
        title: "psl config",
        body: "用你的编辑器打开 psl 在这里真正会读的那份 .pslrc。哪里都还没有配置的话，它先把示例写出来，小节已经在了，只有密钥空着；写错了什么，关上编辑器的那一刻就会被指出来，而不是等到下一次编译。",
      },
      {
        title: "psl usage",
        body: "psl 发出的每个请求都有记录。psl usage 把它们加起来，按花费从大到小打出每个模型用了多少 —— 请求数、输入、输出。表格走 stdout，别的什么都不走，所以能直接接进任何读表格的东西。",
      },
      {
        title: "它做过的每件事，都有账",
        body: "每个请求都以一行 JSON 落进 ~/.psl/psl.log —— 模型、token、那句指令，还有槽检索到的页面。你的密钥从不出现在里面，图片字节也不会；它住在你的仓库之外，所以没有什么会被不小心提交。",
      },
    ],

    installTitle: "怎么装",
    install: {
      body: "一行命令，不需要额外装任何东西。安装脚本会从最新的 release 取你平台的构建，用 release 的校验和核对 —— 核不上的绝不安装 —— 然后把 psl 放进你的 PATH。不需要 Go 工具链。",
      platformsLabel: "平台",
      platforms: { unix: "macOS · Linux", windows: "Windows" },
      notes: {
        unix: "能写就装到 /usr/local/bin，不能就装到 ~/.local/bin —— 两种都不需要 root。想装别处，把 --prefix 顺着管道传进去。",
        windows: "装到 %LOCALAPPDATA%\\Programs\\psl 并加进你的用户 PATH，所以不需要管理员权限。装完开一个新终端，psl 才找得到。",
      },
      copy: "复制",
      copied: "已复制",
      updateBody: "之后它会自己保持更新。每次下载都会用 release 的校验和核对 —— 核不上的绝不安装，更新失败也只是让原来能用的 psl 原地不动。",
    },
    usedTitle: "用在哪里",
    relatedName: "Pob →",
    relatedBody: "桌面自动化，由 Macro PSL 驱动。操作应用的宏是用槽写的，所以一步可以直接说要做什么，而不是写死一个坐标。",
    releases: "Releases",
  },

  ja: {
    title: "psl — Prompt Script Language",
    tagline: "Prompt Script Language —— 他の言語で書かれたファイルの中に AI への指示をそのまま埋め込める、AI ネイティブな言語。",
    ledeBefore: "指示を ",
    ledeMiddle: " で囲むと、そこがスロットになります。",
    ledeAfter: " コンパイラがそのスロットを、モデルの書いたコードでその場で埋めます。いま手元にあるファイルの中で。",
    installCta: "psl をインストール",
    source: "GitHub のソース",
    docs: "ドキュメント",
    tryARun: "一度動かしてみる",
    compiler: {
      run: "実行",
      reset: "戻す",
      caption: "一回の実行につき、スロット一つ。残りがなくなるまで、もう一度。",
      slots: [
        "Fib への一行のドキュメントコメント、Go のスタイルで",
        "a と b を使って反復ループと return を埋める",
      ],
    },
    syntax: "文法はこれだけ",
    syntaxNote: "以上です。キーワードも import も、ファイル内の設定もありません。区切りの内側の空白は任意で、スロットは複数行にまたがっても構いません。",
    rules: [
      {
        title: "その言語で書いてくれる",
        body: "モデルにはスロットの位置を示したファイル全体が渡ります。だから返ってくるコードは周囲の言語で書かれ、上ですでに定義された名前をそのまま使います。行に単独で置かれたスロットは、その行の桁に合わせて字下げされます。",
      },
      {
        title: "本物のコードには手を出さない",
        body: "C++ の std::cout、Rust の Foo::Bar、PHP の self::method —— スコープ解決の :: は必ず識別子に接しており、接した :: が区切りになることはありません。ファイル内の既存のコードは、読めるとおりに動き続けます。",
      },
      {
        title: "一スロット、一実行",
        body: "実行ごとに、残っている最初のスロットだけを解決してファイルに書き戻します。ファイルは常に本物のファイルであって生成途中の下書きにはならず、どの実行のあとでも手を止めて読めます。",
      },
      {
        title: "スロットごとにモデルを選ぶ",
        body: ":: xxx :: は既定のモデルを使います。指示の前にモデル名を書けば —— :: gpt-5.6> xxx :: —— そのスロットだけがそちらに渡ります。",
      },
      {
        title: "名前が言語を言う",
        body: "PSL ファイルは fib.go.psl、bot.py.psl、Program.cs.psl —— 真ん中の拡張子は飾りではありません。C、C#、Go、JavaScript、Python、Rust、TypeScript、そして Macro PSL には、どの :: が言語のものかを見分ける専用の規則があります。それ以外の言語は汎用規則でコンパイルされ、そうしたことを自分で言います。",
      },
      {
        title: "調べにいけるスロット",
        body: "スロットは一度だけ解決され、答えはファイルへ凍結されます。だから、いまの事実にかかる指示は、モデルの記憶の分しか正しくなれません。.pslrc のモデルの節に web_search=on と書けば、調べにいきます —— 検索が要るかどうかはモデルが判断し、検索そのものは二つ目のモデルが引き受け、問い合わせと見つけたページはすべてログに残ります。",
      },
    ],
    runtime: {
      title: "Python のランタイム",
      intro: "psl run は PSL のソースを隣の Python ファイルへ変換し、そのファイルを実行します。bot.py.psl はそのまま。Python が実行する bot.py が生成されます。",
      instruction: "反復 {i} のために新しい挨拶を一つ",
      output: [
        "はじめまして。まずは一回目のごあいさつ。",
        "二周目です。まだここにいます、うれしいことに。",
        "三度目、これで最後。ご一緒できてよかった。",
      ],
      outputNote: "もう一度走らせれば、三行ともまた別の文章になります。",
      facts: [
        {
          title: "実行するたび、新しい値",
          body: "Python では、スロットはランタイム式です。ループが三回そこへ到達すれば psl も三回解決し、反復ごとに新しい値を返します。",
        },
        {
          title: "その場の値と、ソース全体の文脈",
          body: "指示は実行箇所で f-string として評価されるため、その時点のループ変数や関数の値を使えます。モデルには元のソース全体と、スロットの正確な位置も渡ります。",
        },
        {
          title: "値を置ける場所で使う",
          body: "ランタイムスロットは式として直接使うか、文字列全体にします。ほかの文字列と混ぜたスロットやコメント内のスロットは拒否されます。前後の文字が必要なら f-string を使います。",
        },
        {
          title: "走らせるものは psl が見つける",
          body: "二つ目の拡張子は規則だけでなく実行係も選びます。Python なら virtualenv、JavaScript なら node、TypeScript なら tsx・bun・deno のどれか、Go は go run、C と Rust は cc や rustc で一時的なバイナリに。-- のあとの引数はあなたのプログラムのもので、psl のものではありません。",
        },
      ],
      note: "通常の psl bot.py.psl はこれまでどおりコンパイル時の動作で、一回につき一つのスロットをソースへ書き込みます。ライブなランタイムスロットに対応する最初の言語は Python で、ほかの言語は psl run でもコンパイル時のスロット動作を使います —— そのスロットは一度の実行ですべて解決され、ソースの隣の生成ファイルへ書かれます。",
    },
    optionsTitle: "スロットに手がかりを足す",
    options: [
      {
        flag: "--image",
        body: "見せるものを渡します。スクリーンショット、モック、写真。ファイルパス、data: URL、base64 のいずれでも。PNG・JPEG・GIF・WebP に対応。",
      },
      {
        flag: "--prompt",
        body: "ファイルからは分からないことを伝えます。呼んでいる API、各引数の意味、単位。テキストの代わりにパスを渡せば psl がそのファイルを読みます。あくまで文脈であって、指示そのものではありません。",
      },
    ],
    toolsTitle: "コンパイラのまわり",
    tools: [
      {
        title: "設定なしで動く",
        body: "OPENAI_API_KEY か ANTHROPIC_API_KEY が環境にあれば、psl はそのまま動きます。既定のモデルを替えたいとき、一つのファイルに何台か置きたいとき、自分のエンドポイントに向けたいとき、はじめて .pslrc を書きます —— 節とは名前と base_url と鍵のことなので、ローカルのモデルもほかと変わらない一節です。",
      },
      {
        title: "psl config",
        body: "psl がこの場所で実際に読む .pslrc を、あなたのエディタで開きます。まだどこにも設定がなければ先に例を書き出すので、節はもうそこにあり、空いているのは鍵だけ。書き間違いはエディタを閉じたその場で指摘されます。次のコンパイルまで待たされることはありません。",
      },
      {
        title: "psl usage",
        body: "psl が出したリクエストはすべて記録されています。psl usage がそれを合算し、モデルごとに使った分を重い順に並べます —— リクエスト数、入力、出力。表は stdout へ、それ以外は何も出ないので、表を読むものへそのまま流し込めます。",
      },
      {
        title: "したことは全部、帳簿に",
        body: "リクエストは一件ずつ JSON の一行として ~/.psl/psl.log に落ちます —— モデル、トークン、あの指示、スロットが検索して見つけたページも。鍵は決して入らず、画像のバイト列も入りません。リポジトリの外に住んでいるので、うっかりコミットされるものもありません。",
      },
    ],

    installTitle: "入手する",
    install: {
      body: "一行だけ。ほかに入れるものはありません。インストーラは最新リリースから自分のプラットフォーム向けのビルドを取り、リリースのチェックサムで検証し —— 検証できないものは決してインストールされません —— psl を PATH に置きます。Go のツールチェーンは要りません。",
      platformsLabel: "プラットフォーム",
      platforms: { unix: "macOS · Linux", windows: "Windows" },
      notes: {
        unix: "書ける場合は /usr/local/bin、そうでなければ ~/.local/bin へ。どちらも root は要りません。別の場所に入れるなら --prefix をパイプ越しに渡します。",
        windows: "%LOCALAPPDATA%\\Programs\\psl に入れ、ユーザーの PATH に追加するので、管理者権限は要りません。psl が見つかるよう、あとで新しいターミナルを開いてください。",
      },
      copy: "コピー",
      copied: "コピーしました",
      updateBody: "あとは自分で最新に保ちます。ダウンロードはリリースのチェックサムで毎回検証され、検証できないものは決してインストールされません。更新に失敗しても、動いている psl はそのまま残ります。",
    },
    usedTitle: "使われている場所",
    relatedName: "Pob →",
    relatedBody: "Macro PSL で動くデスクトップ自動化。アプリを操作するマクロはスロットで書かれるので、座標を名指しする代わりに「何をするか」を書けます。",
    releases: "Releases",
  },

  fr: {
    title: "psl — Prompt Script Language",
    tagline: "Prompt Script Language — un langage natif IA qui vous permet d'intégrer des instructions d'IA dans des fichiers écrits dans d'autres langages.",
    ledeBefore: "Entourez une instruction de délimiteurs ",
    ledeMiddle: " et elle devient un slot. Le compilateur ",
    ledeAfter: " remplit ce slot avec du code écrit par le modèle, sur place, dans le fichier que vous avez déjà.",
    installCta: "Installer psl",
    source: "Code source sur GitHub",
    docs: "Documentation",
    tryARun: "Lancer un essai",
    compiler: {
      run: "lancer",
      reset: "réinitialiser",
      caption: "Une exécution, un slot. Relancez jusqu'à ce qu'il n'en reste plus dans le fichier.",
      slots: [
        "commentaire de doc d'une ligne pour Fib, style Go",
        "compléter la boucle itérative et le return, avec a et b",
      ],
    },
    syntax: "Toute la syntaxe",
    syntaxNote: "C'est tout. Pas de mots-clés, pas d'imports, pas de configuration dans le fichier. Les espaces à l'intérieur des délimiteurs sont facultatifs, et un slot peut s'étendre sur plusieurs lignes.",
    rules: [
      {
        title: "Il écrit dans votre langage",
        body: "Le modèle voit le fichier entier, slot marqué, donc ce qui revient est écrit dans le langage environnant et réutilise les noms déjà définis plus haut. Un slot seul sur sa ligne est indenté à la colonne de cette ligne.",
      },
      {
        title: "Il ne touche pas au vrai code",
        body: "Le std::cout de C++, le Foo::Bar de Rust, le self::method de PHP — la résolution de portée colle toujours :: à un identifiant, et un :: collé n'est jamais un délimiteur. Le code existant du fichier fonctionne toujours comme il se lit.",
      },
      {
        title: "Un slot, une exécution",
        body: "Chaque exécution résout le premier slot restant et l'écrit dans le fichier. Le fichier reste toujours un vrai fichier, jamais un brouillon à moitié généré, et vous pouvez vous arrêter pour le lire après n'importe quelle exécution.",
      },
      {
        title: "Un modèle par slot",
        body: "Un :: xxx :: nu utilise votre modèle par défaut. Nommez-en un devant l'instruction — :: gpt-5.6> xxx :: — et ce slot seul lui est confié.",
      },
      {
        title: "Le nom dit le langage",
        body: "Un fichier PSL s'appelle fib.go.psl, bot.py.psl, Program.cs.psl — l'extension du milieu n'est pas décorative. C, C#, Go, JavaScript, Python, Rust, TypeScript et Macro PSL ont chacun leurs règles pour savoir quels :: appartiennent au langage ; tout le reste est compilé selon les règles génériques, et psl le signale.",
      },
      {
        title: "Un slot qui sait chercher",
        body: "Un slot est résolu une fois puis figé dans le fichier : une instruction qui dépend d'un fait actuel ne vaut donc que ce dont le modèle se souvient. Ajoutez web_search=on dans la section d'un modèle du .pslrc et il va vérifier — le modèle décide si un slot a besoin d'une recherche, un second modèle la mène, et chaque requête ainsi que les pages trouvées vont dans le journal.",
      },
    ],
    runtime: {
      title: "Python à l'exécution",
      intro: "psl run traduit la source PSL en un fichier Python placé à côté, puis exécute ce fichier. bot.py.psl reste intact ; bot.py est généré pour que Python l'exécute.",
      instruction: "donne-moi une nouvelle salutation pour l'itération {i}",
      output: [
        "Salut — premier tour, et content que tu sois là.",
        "Deuxième tour : toujours là, toujours ravi de te voir.",
        "Troisième et dernier. Un plaisir de t'avoir avec nous.",
      ],
      outputNote: "Relancez-le et les trois lignes reviennent différentes.",
      facts: [
        {
          title: "Une valeur neuve à chaque fois",
          body: "En Python, un slot est une expression évaluée à l'exécution. Si Python l'atteint trois fois dans une boucle, psl le résout trois fois et renvoie une nouvelle valeur à chaque itération.",
        },
        {
          title: "Valeurs vivantes, contexte complet",
          body: "L'instruction est évaluée comme une f-string à l'endroit où elle s'exécute, elle voit donc les valeurs actuelles de la boucle et de la fonction. Le modèle reçoit aussi la source d'origine complète et la position exacte du slot.",
        },
        {
          title: "Où placer une valeur",
          body: "Utilisez un slot d'exécution comme expression ou comme contenu entier d'une chaîne. Un slot mêlé à d'autre texte dans une chaîne, ou placé dans un commentaire, est refusé ; utilisez une f-string s'il lui faut du texte autour.",
        },
        {
          title: "Quel que soit l'exécutant, psl le trouve",
          body: "La deuxième extension choisit l'exécutant autant que les règles : un virtualenv pour Python, node pour JavaScript, tsx, bun ou deno pour TypeScript, go run, un binaire temporaire issu de cc ou rustc. Les arguments après -- appartiennent à votre programme, pas à psl.",
        },
      ],
      note: "La commande psl bot.py.psl seule compile toujours un slot dans la source à chaque exécution. Python est le premier langage doté de slots d'exécution vivants ; les autres langages gardent la sémantique de compilation sous psl run — tous leurs slots résolus en une seule exécution, dans le fichier généré à côté de la source.",
    },
    optionsTitle: "Donner plus d'éléments à un slot",
    options: [
      {
        flag: "--image",
        body: "Donnez au slot quelque chose à regarder — une capture d'écran, une maquette, une photo. Accepte un chemin de fichier, une URL data: ou du base64. PNG, JPEG, GIF et WebP.",
      },
      {
        flag: "--prompt",
        body: "Dites-lui ce que le fichier ne dit pas : l'API appelée, le sens de chaque paramètre, les unités. Passez un chemin au lieu d'un texte et psl lit le fichier. C'est du contexte, jamais l'instruction.",
      },
    ],
    toolsTitle: "Autour du compilateur",
    tools: [
      {
        title: "Aucune configuration requise",
        body: "Avec OPENAI_API_KEY ou ANTHROPIC_API_KEY exportée, psl fonctionne tel quel. Écrivez un .pslrc quand vous voulez un autre modèle par défaut, plusieurs modèles dans un même fichier ou votre propre endpoint — une section, c'est juste un nom, une base_url et une clé, donc un modèle local est une section comme une autre.",
      },
      {
        title: "psl config",
        body: "Ouvre dans votre éditeur le .pslrc que psl lirait réellement ici. S'il n'existe encore aucune configuration, il écrit d'abord l'exemple : les sections sont déjà là et seules les clés sont vides. Une faute de frappe est signalée à la fermeture de l'éditeur, pas à la compilation suivante.",
      },
      {
        title: "psl usage",
        body: "Chaque requête de psl est enregistrée. psl usage fait le total et affiche ce que chaque modèle a consommé — requêtes, entrée, sortie — du plus gros au plus petit. Le tableau va sur stdout et rien d'autre, il se branche donc directement sur tout ce qui lit des tableaux.",
      },
      {
        title: "Tout ce qu'il a fait, consigné",
        body: "Chaque requête devient une ligne JSON dans ~/.psl/psl.log — modèle, tokens, l'instruction, et les pages qu'un slot a consultées. Votre clé n'y figure jamais, pas plus que les octets des images ; le fichier vit hors de vos dépôts, il n'y a donc rien à committer par erreur.",
      },
    ],

    installTitle: "L'obtenir",
    install: {
      body: "Une ligne, et rien d'autre à installer. L'installateur prend la version pour votre plateforme dans la dernière release, la vérifie avec les sommes de contrôle de la release — une version invérifiable n'est jamais installée — et place psl dans votre PATH. Aucune chaîne d'outils Go nécessaire.",
      platformsLabel: "Plateforme",
      platforms: { unix: "macOS · Linux", windows: "Windows" },
      notes: {
        unix: "S'installe dans /usr/local/bin si vous pouvez y écrire, sinon dans ~/.local/bin : pas besoin de root dans un cas comme dans l'autre. Passez --prefix à travers le pipe pour l'installer ailleurs.",
        windows: "S'installe dans %LOCALAPPDATA%\\Programs\\psl et dans le PATH de votre utilisateur, sans droits d'administrateur. Ouvrez ensuite un nouveau terminal pour que psl soit trouvé.",
      },
      copy: "copier",
      copied: "copié",
      updateBody: "Il se tient ensuite à jour tout seul. Chaque téléchargement est vérifié avec les sommes de contrôle de la release — une version invérifiable n'est jamais installée, et une mise à jour ratée laisse le psl qui fonctionne exactement où il était.",
    },
    usedTitle: "Où il sert",
    relatedName: "Pob →",
    relatedBody: "Automatisation de bureau, pilotée par Macro PSL. Les macros qui manipulent une application sont écrites avec des slots : une étape peut dire quoi faire au lieu de donner une coordonnée.",
    releases: "Releases",
  },

  es: {
    title: "psl — Prompt Script Language",
    tagline: "Prompt Script Language — un lenguaje nativo de IA que te permite incrustar instrucciones de IA en archivos escritos en otros lenguajes.",
    ledeBefore: "Envuelve una instrucción entre delimitadores ",
    ledeMiddle: " y se convierte en un slot. El compilador ",
    ledeAfter: " rellena el slot con código que escribe el modelo, en su sitio, en el archivo que ya tienes.",
    installCta: "Instalar psl",
    source: "Código fuente en GitHub",
    docs: "Documentación",
    tryARun: "Prueba una ejecución",
    compiler: {
      run: "ejecutar",
      reset: "reiniciar",
      caption: "Una ejecución, un slot. Vuelve a ejecutarlo hasta que no quede ninguno en el archivo.",
      slots: [
        "comentario de documentación de una línea para Fib, estilo Go",
        "completa el bucle iterativo y el return, usando a y b",
      ],
    },
    syntax: "Toda la sintaxis",
    syntaxNote: "Eso es todo. Sin palabras clave, sin imports, sin configuración en el archivo. Los espacios dentro de los delimitadores son opcionales, y un slot puede ocupar varias líneas.",
    rules: [
      {
        title: "Escribe en tu lenguaje",
        body: "El modelo ve el archivo entero con el slot marcado, así que lo que devuelve está escrito en el lenguaje que lo rodea y reutiliza los nombres ya definidos más arriba. Un slot solo en su línea se sangra a la columna de esa línea.",
      },
      {
        title: "No se mete en el código real",
        body: "El std::cout de C++, el Foo::Bar de Rust, el self::method de PHP — la resolución de ámbito siempre pega :: a un identificador, y un :: pegado nunca es un delimitador. El código que ya está en el archivo sigue funcionando tal como se lee.",
      },
      {
        title: "Un slot, una ejecución",
        body: "Cada ejecución resuelve el primer slot pendiente y lo escribe en el archivo. El archivo siempre es un archivo real, nunca un borrador a medio generar, y puedes parar a leerlo después de cualquier ejecución.",
      },
      {
        title: "Un modelo por slot",
        body: "Un :: xxx :: a secas usa tu modelo por defecto. Pon un nombre delante de la instrucción — :: gpt-5.6> xxx :: — y solo ese slot va a ese modelo.",
      },
      {
        title: "El nombre dice el lenguaje",
        body: "Un archivo PSL se llama fib.go.psl, bot.py.psl, Program.cs.psl — la extensión del medio no es decoración. C, C#, Go, JavaScript, Python, Rust, TypeScript y Macro PSL tienen cada uno sus reglas sobre qué :: pertenecen al lenguaje; todo lo demás se compila con las reglas genéricas, y psl lo avisa.",
      },
      {
        title: "Un slot que puede buscar",
        body: "Un slot se resuelve una vez y queda fijado en el archivo, así que una instrucción que depende de un dato actual vale lo que recuerde el modelo. Pon web_search=on en la sección de un modelo del .pslrc y saldrá a buscar — el modelo decide si un slot necesita una búsqueda, un segundo modelo la hace, y cada consulta y las páginas encontradas quedan en el registro.",
      },
    ],
    runtime: {
      title: "Python en tiempo de ejecución",
      intro: "psl run traduce el código PSL a un archivo Python junto a él y luego ejecuta ese archivo. bot.py.psl queda intacto; bot.py se genera para que Python lo ejecute.",
      instruction: "dame un saludo nuevo para la iteración {i}",
      output: [
        "Hola — primera vuelta, y qué bien que hayas venido.",
        "Segunda ronda: sigo aquí, y sigo encantado de verte.",
        "Tercera y última. Qué bueno tenerte por aquí.",
      ],
      outputNote: "Ejecútalo otra vez y las tres líneas saldrán distintas.",
      facts: [
        {
          title: "Un valor nuevo cada vez",
          body: "En Python, un slot es una expresión en tiempo de ejecución. Si Python llega a él tres veces en un bucle, psl lo resuelve tres veces y devuelve un valor nuevo en cada iteración.",
        },
        {
          title: "Valores en vivo, contexto completo",
          body: "La instrucción se evalúa como una f-string donde se ejecuta, así que ve los valores actuales del bucle y de la función. El modelo también recibe el código original completo y la posición exacta del slot.",
        },
        {
          title: "Dónde va un valor",
          body: "Usa un slot de ejecución como expresión o como contenido completo de una cadena. Un slot mezclado con otro texto de la cadena, o puesto en un comentario, se rechaza; usa una f-string cuando necesite texto alrededor.",
        },
        {
          title: "Lo ejecute lo que lo ejecute, psl lo encuentra",
          body: "La segunda extensión elige el ejecutor además de las reglas: un virtualenv para Python, node para JavaScript, tsx, bun o deno para TypeScript, go run, un binario temporal de cc o rustc. Los argumentos después de -- son de tu programa, no de psl.",
        },
      ],
      note: "El comando psl bot.py.psl a secas sigue compilando un slot en el código en cada ejecución. Python es el primer lenguaje con slots de ejecución en vivo; los demás lenguajes mantienen la semántica de compilación con psl run — todos sus slots se resuelven en esa única ejecución, en el archivo generado junto al código fuente.",
    },
    optionsTitle: "Darle más contexto a un slot",
    options: [
      {
        flag: "--image",
        body: "Dale al slot algo que mirar — una captura de pantalla, un mockup, una foto. Acepta una ruta de archivo, una URL data: o base64. PNG, JPEG, GIF y WebP.",
      },
      {
        flag: "--prompt",
        body: "Cuéntale lo que el archivo no dice: la API a la que se llama, qué significa cada parámetro, en qué unidades. Pasa una ruta en vez de texto y psl lee el archivo. Es contexto, nunca la instrucción.",
      },
    ],
    toolsTitle: "Alrededor del compilador",
    tools: [
      {
        title: "Sin configuración",
        body: "Con OPENAI_API_KEY o ANTHROPIC_API_KEY exportada, psl funciona tal cual. Escribe un .pslrc cuando quieras otro modelo por defecto, varios modelos en un archivo o un endpoint propio — una sección es solo un nombre, una base_url y una clave, así que un modelo local es una sección como cualquier otra.",
      },
      {
        title: "psl config",
        body: "Abre en tu editor el .pslrc que psl leería realmente aquí. Si aún no hay configuración en ningún sitio, primero escribe el ejemplo, así que las secciones ya están y solo faltan las claves; una errata se avisa al cerrar el editor, no en la siguiente compilación.",
      },
      {
        title: "psl usage",
        body: "Cada petición de psl queda registrada. psl usage la suma e imprime lo que ha gastado cada modelo — peticiones, entrada, salida — de mayor a menor. La tabla va a stdout y nada más, así que se encadena directamente con cualquier cosa que lea tablas.",
      },
      {
        title: "Todo lo que hizo, por escrito",
        body: "Cada petición queda como una línea JSON en ~/.psl/psl.log — modelo, tokens, la instrucción y las páginas que buscó un slot. Tu clave nunca aparece, ni tampoco los bytes de las imágenes; vive fuera de tus repositorios, así que no hay nada que subir por accidente.",
      },
    ],

    installTitle: "Cómo conseguirlo",
    install: {
      body: "Una línea, y nada más que instalar. El instalador toma la versión para tu plataforma de la última release, la comprueba con las sumas de verificación de la release — una que no puede verificar nunca se instala — y pone psl en tu PATH. Sin toolchain de Go.",
      platformsLabel: "Plataforma",
      platforms: { unix: "macOS · Linux", windows: "Windows" },
      notes: {
        unix: "Va a /usr/local/bin si puedes escribir ahí, y si no a ~/.local/bin, así que en ningún caso hace falta root. Pasa --prefix a través del pipe para ponerlo en otro sitio.",
        windows: "Va a %LOCALAPPDATA%\\Programs\\psl y al PATH de tu usuario, así que no hacen falta permisos de administrador. Abre después una terminal nueva para que se encuentre psl.",
      },
      copy: "copiar",
      copied: "copiado",
      updateBody: "A partir de ahí se mantiene al día solo. Cada descarga se comprueba con las sumas de verificación de la release — una que no puede verificar nunca se instala, y una actualización fallida deja el psl que funciona exactamente donde estaba.",
    },
    usedTitle: "Dónde se usa",
    relatedName: "Pob →",
    relatedBody: "Automatización de escritorio, impulsada por Macro PSL. Las macros que manejan una aplicación se escriben con slots, así que un paso puede decir qué hacer en lugar de dar una coordenada.",
    releases: "Releases",
  },

  de: {
    title: "psl — Prompt Script Language",
    tagline: "Prompt Script Language — eine KI-native Sprache, mit der du KI-Anweisungen in Dateien einbettest, die in anderen Sprachen geschrieben sind.",
    ledeBefore: "Setz eine Anweisung zwischen ",
    ledeMiddle: "-Begrenzer, und sie wird zum Slot. Der ",
    ledeAfter: "-Compiler füllt den Slot mit Code, den das Modell schreibt — an Ort und Stelle, in der Datei, die du schon hast.",
    installCta: "psl installieren",
    source: "Quellcode auf GitHub",
    docs: "Dokumentation",
    tryARun: "Einen Lauf ausprobieren",
    compiler: {
      run: "ausführen",
      reset: "zurücksetzen",
      caption: "Ein Lauf, ein Slot. Wiederholen, bis keiner mehr in der Datei ist.",
      slots: [
        "einzeiliger Doc-Kommentar für Fib, im Go-Stil",
        "iterative Schleife und return ergänzen, mit a und b",
      ],
    },
    syntax: "Die ganze Syntax",
    syntaxNote: "Das ist alles. Keine Schlüsselwörter, keine Imports, keine Konfiguration in der Datei. Leerzeichen innerhalb der Begrenzer sind optional, und ein Slot darf sich über mehrere Zeilen erstrecken.",
    rules: [
      {
        title: "Es schreibt in deiner Sprache",
        body: "Das Modell sieht die ganze Datei mit markiertem Slot, also ist das Ergebnis in der umgebenden Sprache geschrieben und verwendet die Namen, die weiter oben schon definiert sind. Ein Slot allein in seiner Zeile wird auf deren Spalte eingerückt.",
      },
      {
        title: "Es hält sich aus echtem Code heraus",
        body: "std::cout in C++, Foo::Bar in Rust, self::method in PHP — Scope-Auflösung klebt :: immer an einen Bezeichner, und ein angeklebtes :: ist nie ein Begrenzer. Bestehender Code in der Datei funktioniert weiter so, wie er sich liest.",
      },
      {
        title: "Ein Slot, ein Lauf",
        body: "Jeder Lauf löst den ersten verbleibenden Slot auf und schreibt ihn zurück in die Datei. Die Datei ist immer eine echte Datei, nie ein halb generierter Entwurf, und du kannst nach jedem Lauf anhalten und sie lesen.",
      },
      {
        title: "Ein Modell pro Slot",
        body: "Ein bloßes :: xxx :: nutzt dein Standardmodell. Nenn eines vor der Anweisung — :: gpt-5.6> xxx :: — und nur dieser Slot geht an es.",
      },
      {
        title: "Der Name verrät die Sprache",
        body: "Eine PSL-Datei heißt fib.go.psl, bot.py.psl, Program.cs.psl — die mittlere Endung ist keine Dekoration. C, C#, Go, JavaScript, Python, Rust, TypeScript und Macro PSL haben jeweils eigene Regeln dafür, welche :: zur Sprache gehören; alles andere wird nach den generischen Regeln kompiliert, und psl sagt das auch.",
      },
      {
        title: "Ein Slot, der nachschlagen kann",
        body: "Ein Slot wird einmal aufgelöst und in die Datei eingefroren, also ist eine Anweisung, die von einer aktuellen Tatsache abhängt, nur so gut wie das Gedächtnis des Modells. Setz web_search=on in den Abschnitt eines Modells in der .pslrc, und es schaut nach — das Modell entscheidet, ob ein Slot eine Suche braucht, ein zweites Modell sucht, und jede Anfrage samt gefundenen Seiten landet im Log.",
      },
    ],
    runtime: {
      title: "Python zur Laufzeit",
      intro: "psl run übersetzt den PSL-Quelltext in eine Python-Datei daneben und führt diese Datei aus. bot.py.psl bleibt unverändert; bot.py wird erzeugt, damit Python es ausführt.",
      instruction: "gib mir einen neuen Gruß für Durchlauf {i}",
      output: [
        "Hallo — erste Runde, und schön, dass du da bist.",
        "Runde zwei: immer noch hier, immer noch froh, dich zu sehen.",
        "Die dritte und letzte. Gut, dich dabeizuhaben.",
      ],
      outputNote: "Führ es noch einmal aus, und alle drei Zeilen kommen anders zurück.",
      facts: [
        {
          title: "Jedes Mal ein frischer Wert",
          body: "In Python ist ein Slot ein Laufzeitausdruck. Erreicht Python ihn in einer Schleife dreimal, löst psl ihn dreimal auf und liefert in jedem Durchlauf einen neuen Wert.",
        },
        {
          title: "Live-Werte, voller Quellkontext",
          body: "Die Anweisung wird dort, wo sie läuft, als f-String ausgewertet und sieht daher die aktuellen Schleifen- und Funktionswerte. Das Modell bekommt außerdem den vollständigen Originalquelltext und die genaue Position des Slots.",
        },
        {
          title: "Wohin ein Wert gehört",
          body: "Nutze einen Laufzeit-Slot als Ausdruck oder als gesamten Inhalt eines Strings. Ein Slot, der mit anderem String-Text gemischt oder in einen Kommentar gesetzt ist, wird abgelehnt; nimm einen f-String, wenn er Text drumherum braucht.",
        },
        {
          title: "Egal, was es ausführt — psl findet es",
          body: "Die zweite Endung wählt den Ausführer ebenso wie die Regeln: ein virtualenv für Python, node für JavaScript, tsx, bun oder deno für TypeScript, go run, ein temporäres Binary aus cc oder rustc. Argumente nach -- gehören deinem Programm, nicht psl.",
        },
      ],
      note: "Der einfache Befehl psl bot.py.psl kompiliert weiterhin bei jedem Lauf einen Slot in den Quelltext. Python ist die erste Sprache mit Live-Slots zur Laufzeit; andere Sprachen behalten unter psl run die Semantik zur Compile-Zeit — alle ihre Slots werden in diesem einen Lauf aufgelöst, in die erzeugte Datei neben dem Quelltext.",
    },
    optionsTitle: "Einem Slot mehr mitgeben",
    options: [
      {
        flag: "--image",
        body: "Gib dem Slot etwas zum Anschauen — einen Screenshot, ein Mockup, ein Foto. Nimmt einen Dateipfad, eine data:-URL oder Base64. PNG, JPEG, GIF und WebP.",
      },
      {
        flag: "--prompt",
        body: "Sag ihm, was die Datei nicht verrät: die aufgerufene API, was jeder Parameter bedeutet, in welchen Einheiten. Übergib statt Text einen Pfad, und psl liest die Datei. Es ist Kontext, nie die Anweisung.",
      },
    ],
    toolsTitle: "Rund um den Compiler",
    tools: [
      {
        title: "Keine Konfiguration nötig",
        body: "Mit exportiertem OPENAI_API_KEY oder ANTHROPIC_API_KEY funktioniert psl sofort. Schreib eine .pslrc, wenn du ein anderes Standardmodell, mehrere Modelle in einer Datei oder einen eigenen Endpoint willst — ein Abschnitt ist nur ein Name, eine base_url und ein Schlüssel, also ist ein lokales Modell ein Abschnitt wie jeder andere.",
      },
      {
        title: "psl config",
        body: "Öffnet die .pslrc, die psl hier tatsächlich lesen würde, in deinem Editor. Gibt es noch nirgends eine Konfiguration, schreibt es zuerst das Beispiel hinein, sodass die Abschnitte schon da sind und nur die Schlüssel fehlen; ein Tippfehler wird beim Schließen des Editors gemeldet, nicht erst beim nächsten Kompilieren.",
      },
      {
        title: "psl usage",
        body: "Jede Anfrage von psl wird aufgezeichnet. psl usage zählt sie zusammen und zeigt, was jedes Modell verbraucht hat — Anfragen, Eingabe, Ausgabe — das größte zuerst. Die Tabelle geht nach stdout und sonst nichts, sie lässt sich also direkt in alles pipen, was Tabellen liest.",
      },
      {
        title: "Alles, was es tat, protokolliert",
        body: "Jede Anfrage landet als JSON-Zeile in ~/.psl/psl.log — Modell, Tokens, die Anweisung und alle Seiten, die ein Slot gesucht hat. Dein Schlüssel steht nie darin, Bildbytes auch nicht; die Datei liegt außerhalb deiner Repositories, es gibt also nichts, was du versehentlich committen könntest.",
      },
    ],

    installTitle: "So bekommst du es",
    install: {
      body: "Eine Zeile, und nichts weiter zu installieren. Der Installer holt den Build für deine Plattform aus dem neuesten Release, prüft ihn gegen die Prüfsummen des Releases — was sich nicht verifizieren lässt, wird nie installiert — und legt psl in deinen PATH. Keine Go-Toolchain nötig.",
      platformsLabel: "Plattform",
      platforms: { unix: "macOS · Linux", windows: "Windows" },
      notes: {
        unix: "Landet in /usr/local/bin, wenn du dort schreiben darfst, sonst in ~/.local/bin — root ist also in keinem Fall nötig. Gib --prefix durch die Pipe mit, um es woanders abzulegen.",
        windows: "Landet in %LOCALAPPDATA%\\Programs\\psl und in deinem Benutzer-PATH, Administratorrechte sind also nicht nötig. Öffne danach ein neues Terminal, damit psl gefunden wird.",
      },
      copy: "kopieren",
      copied: "kopiert",
      updateBody: "Ab dann hält es sich selbst aktuell. Jeder Download wird gegen die Prüfsummen des Releases geprüft — was sich nicht verifizieren lässt, wird nie installiert, und ein fehlgeschlagenes Update lässt das funktionierende psl genau da, wo es war.",
    },
    usedTitle: "Wo es eingesetzt wird",
    relatedName: "Pob →",
    relatedBody: "Desktop-Automatisierung, angetrieben von Macro PSL. Die Makros, die eine Anwendung bedienen, werden mit Slots geschrieben, sodass ein Schritt sagen kann, was zu tun ist, statt eine Koordinate zu nennen.",
    releases: "Releases",
  },
};

const LANGUAGES = [
  { code: "en", label: "EN" },
  { code: "zh", label: "ZH" },
  { code: "ja", label: "JP" },
  { code: "fr", label: "FR" },
  { code: "es", label: "ES" },
  { code: "de", label: "DE" },
];

const STORAGE_KEY = "gcc3-lang";

// Remembered choice first, then what the browser asks for, then English.
const initialLanguage = () => {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved && STRINGS[saved]) return saved;
  } catch {
    // storage can be unavailable; fall through to the browser's language
  }
  const browser = (navigator.language || "").toLowerCase();
  if (browser.startsWith("zh")) return "zh";
  if (browser.startsWith("ja")) return "ja";
  if (browser.startsWith("fr")) return "fr";
  if (browser.startsWith("es")) return "es";
  if (browser.startsWith("de")) return "de";
  return "en";
};

const useStrings = () => {
  const [language, setLanguage] = useState(initialLanguage);

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const choose = (next) => {
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // not being able to remember it is not a reason to refuse the change
    }
    setLanguage(next);
  };

  return { t: STRINGS[language], language, languages: LANGUAGES, setLanguage: choose };
};

export { useStrings };
