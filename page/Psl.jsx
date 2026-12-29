import React, { useEffect } from "react";
import meta from "./meta.json";
import { useStrings } from "./strings";
import LanguageSwitcher from "./LanguageSwitcher";
import Compiler from "./Compiler";
import Install from "./Install";
import { RULE_ICONS } from "./icons";
import styles from "./psl.module.css";

const { github, download } = meta.repositories[0];

const COMMANDS = [
  "psl ui.tsx.psl --image design.png",
  'psl bot.py.psl --prompt "move(x, y) takes absolute screen pixels, origin top-left"',
];

const runtimeExample = (instruction) => `for i in range(3):
    print(f":: ${instruction} ::")`;

const Psl = () => {
  const { t, language, languages, setLanguage } = useStrings();

  useEffect(() => {
    document.title = t.title;
  }, [t]);

  return (
    <div className={styles.page}>
      <nav className={styles.topbar}>
        <a className={styles.home} href="/">gcc³</a>
        <span className={styles.crumb}>/</span>
        <a className={styles.home} href="/apps">apps</a>
        <span className={styles.crumb}>/</span>
        <span className={styles.crumb}>psl</span>
        <LanguageSwitcher language={language} languages={languages} onChange={setLanguage} />
      </nav>

      <header className={styles.hero}>
        <h1 className={styles.wordmark}>psl</h1>
        {/* A heading, not a paragraph: it is the line that says what a name
            as short as this one means, to a reader and to a crawler alike. */}
        <h2 className={styles.tagline}>{t.tagline}</h2>
        <p className={styles.lede}>
          {t.ledeBefore}
          <code className={styles.inline}>::</code>
          {t.ledeMiddle}
          <code className={styles.inline}>psl</code>
          {t.ledeAfter}
        </p>
        <div className={styles.actions}>
          <a className={styles.primary} href="#install">{t.installCta}</a>
          <a className={styles.secondary} href={github} target="_blank" rel="noopener">{t.source}</a>
          <a className={styles.secondary} href="/psl/docs">{t.docs}</a>
        </div>
      </header>

      <section className={styles.section}>
        <h2 className={styles.label}>{t.tryARun}</h2>
        <Compiler t={t.compiler} />
      </section>

      <section className={styles.section}>
        <h2 className={styles.label}>{t.syntax}</h2>
        <div className={styles.syntax}>
          <code className={styles.syntaxLine}>
            <mark className={styles.mark}>:: xxx ::</mark>
          </code>
          <p className={styles.syntaxNote}>{t.syntaxNote}</p>
        </div>
        <div className={styles.rules}>
          {t.rules.map((rule, i) => (
            <div className={styles.rule} key={rule.title}>
              <h3 className={styles.ruleTitle}>{RULE_ICONS[i]}{rule.title}</h3>
              <p className={styles.ruleBody}>{rule.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className={styles.section}>
        <h2 className={styles.label}>{t.runtime.title}</h2>
        <div className={styles.runtime}>
          <pre className={styles.runtimeCommand}>$ psl run bot.py.psl</pre>
          <p className={styles.runtimeIntro}>{t.runtime.intro}</p>

          <div className={styles.runtimeDetail}>
            <div className={styles.runtimeSource}>
              <div className={styles.runtimeFile}>
                <div className={styles.runtimeFileName}>bot.py.psl</div>
                <pre className={styles.runtimeCode}>
                  {runtimeExample(t.runtime.instruction)}
                </pre>
              </div>

              {/* Three iterations, three different lines: the loop is the
                  argument, so the page prints what it actually says. */}
              <div className={styles.runtimeShell}>
                <div className={styles.runtimeShellLabel}>stdout</div>
                <div className={styles.runtimeShellOut}>
                  {t.runtime.output.map((line) => (
                    <div className={styles.runtimeOutLine} key={line}>{line}</div>
                  ))}
                </div>
              </div>
              <p className={styles.runtimeCaption}>{t.runtime.outputNote}</p>
            </div>

            <div className={styles.runtimeFacts}>
              {t.runtime.facts.map((fact) => (
                <div className={styles.runtimeFact} key={fact.title}>
                  <h3 className={styles.runtimeFactTitle}>{fact.title}</h3>
                  <p className={styles.runtimeFactBody}>{fact.body}</p>
                </div>
              ))}
            </div>
          </div>

          <p className={styles.runtimeNote}>{t.runtime.note}</p>
        </div>
      </section>

      <section className={styles.section}>
        <h2 className={styles.label}>{t.optionsTitle}</h2>
        <div className={styles.options}>
          {t.options.map((option, i) => (
            <div className={styles.option} key={option.flag}>
              <div className={styles.flag}>{option.flag}</div>
              <pre className={styles.command}>{COMMANDS[i]}</pre>
              <p className={styles.optionBody}>{option.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className={styles.section}>
        <h2 className={styles.label}>{t.toolsTitle}</h2>
        <div className={styles.rules}>
          {t.tools.map((tool) => (
            <div className={styles.rule} key={tool.title}>
              <h3 className={styles.ruleTitle}>{tool.title}</h3>
              <p className={styles.ruleBody}>{tool.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className={styles.section} id="install">
        <h2 className={styles.label}>{t.installTitle}</h2>
        <Install t={t.install} />
      </section>

      <section className={styles.section}>
        <h2 className={styles.label}>{t.usedTitle}</h2>
        <a className={styles.related} href="/pob">
          <span className={styles.relatedName}>{t.relatedName}</span>
          <span className={styles.relatedBody}>{t.relatedBody}</span>
        </a>
      </section>

      <footer className={styles.footer}>
        <div className={styles.footerLinks}>
          <a href={github} target="_blank" rel="noopener">GitHub</a>
          <a href={download} target="_blank" rel="noopener">{t.releases}</a>
          <a href="/">gcc³</a>
        </div>
        <div className={styles.copyright}>© 2026 gcc3.com</div>
      </footer>
    </div>
  );
};

export default Psl;
