"use client";
import { useEffect, useState } from "react";
import { ArrowDown, ArrowUpRight, Box, ArrowUp, BookOpen } from "lucide-react";

const ids = ["estate", "shrine", "festivals", "community"];
const report =
  "https://softskill.utar.edu.my/documents/nvreports/Johor/68.%20Paloh%20-%20Johor%20%28C%29.pdf";
export default function History({
  zh,
  tourFrom,
}: {
  zh: boolean;
  tourFrom: (stop: number) => void;
}) {
  const t = (en: string, cn: string) => (zh ? cn : en);
  const [current, select] = useState(0);
  useEffect(() => {
    function follow() {
      let active = 0;
      for (let i = 0; i < ids.length; i++) {
        const el = document.getElementById(ids[i]);
        if (
          el &&
          el.getBoundingClientRect().top <= Math.max(165, innerHeight * 0.36)
        )
          active = i;
      }
      select(active);
    }
    follow();
    window.addEventListener("scroll", follow, { passive: true });
    window.addEventListener("resize", follow);
    return () => {
      window.removeEventListener("scroll", follow);
      window.removeEventListener("resize", follow);
    };
  }, [zh]);
  const refs = [
    [
      "https://mytown.newera.edu.my/巴罗/巴罗-宗教/",
      t(
        "New Era University College · Religion in Paloh",
        "新纪元大学学院 · 巴罗宗教",
      ),
      t(
        "The temple secretary’s account, drawn from the 2016 village history.",
        "据《百年巴罗华人志》整理，收录理事会总务林新助的讲述。",
      ),
    ],
    [
      "https://lokashine.wordpress.com/wp-content/uploads/2017/03/100yearsofpaloh_content.pdf#page=11",
      t(
        "A century of Chinese life in Paloh · Contents",
        "《百年巴羅華人誌》目录",
      ),
      t(
        "Edited by 张纹综 and published by the Paloh New Village Committee in 2016. The Qi Tian Gong entry begins on page 106.",
        "张纹综主编，巴罗新村委员会于 2016 年出版。宗教志〈齐天宫〉始于第 106 页。",
      ),
    ],
    [
      report + "#page=8",
      t(
        "Universiti Tunku Abdul Rahman · Paloh, Johor",
        "拉曼大学 · 柔佛巴罗新村调查报告",
      ),
      t(
        "Chiang Kai Lin and Tan Jie Lin, November 2022. Village history, the one-acre grounds and festival customs.",
        "Chiang Kai Lin 与 Tan Jie Lin，2022 年 11 月。记述新村历史、宫址范围与宝诞习俗。",
      ),
    ],
    [
      "https://mychhsk.blogspot.com/2025/10/20251011_71.html?m=0",
      t("China Press Johor · Local news digest", "《中国报》柔佛版新闻摘录"),
      t(
        "11 October 2025. A secondary summary of the temple dinner and school donations.",
        "2025 年 10 月 11 日。〈巴罗齐天宫捐助3所华小〉新闻摘要。",
      ),
    ],
    [
      "https://jiaozong.org.my/v3/images/stories/new/2024/jun/2024_johor-m.pdf#page=5",
      t("Jiao Zong · Johor Chinese primary schools", "教总 · 柔佛州华小名录"),
      t(
        "The 2024 directory lists the three schools under their Chinese and Malay names.",
        "2024 年名录列有三所华小的中文与马来文校名。",
      ),
    ],
  ];
  const cite = (...numbers: number[]) => (
    <sup>
      {numbers.map((n) => (
        <a key={n} href={"#record-" + n} aria-label={t("Source ", "资料 ") + n}>
          [{n}]
        </a>
      ))}
    </sup>
  );
  const visit = (n: number, en: string, cn: string) => (
    <button className="historyTour" onClick={() => tourFrom(n)}>
      <Box size={19} />
      {t(en, cn)}
      <ArrowUpRight size={16} />
    </button>
  );
  return (
    <main className="history" id="beginnings" lang={zh ? "zh-Hans" : "en"}>
      <section className="historyCover">
        <div className="wrap">
          <div className="historyLead">
            <div className="historyOverline">
              {t("Our story", "本宫缘起")}
              <i />
              {t("Paloh, Johor", "柔佛 · 巴罗")}
            </div>
            <h1>
              {t("A prayer in the", "胶园里的一炷香")}
              <br />
              {t("rubber groves", "")}
            </h1>
            <p>
              {t(
                "In 1975, villagers in Paloh asked the Great Sage to watch over workers on a rubber estate. A small shrine would follow.",
                "1975 年，巴罗乡亲为胶园工友祈求平安。后来，村里有了一座供奉齐天大圣的小庙。",
              )}
            </p>
            <a className="btn red" href="#estate">
              {t("Read the story", "从头读起")}
              <ArrowDown size={18} />
            </a>
          </div>
        </div>
        <small>
          {t("Illustration of a Johor rubber estate", "柔佛胶园情景插画")}
        </small>
      </section>
      <div
        className="chapters"
        role="navigation"
        aria-label={t("Story chapters", "章节导航")}
      >
        <div>
          {[
            t("The estate", "胶园"),
            t("The first shrine", "小庙"),
            t("The Great Sage", "大圣"),
            t("The community", "乡情"),
          ].map((name, i) => (
            <a
              key={ids[i]}
              href={"#" + ids[i]}
              aria-current={current === i ? "location" : undefined}
            >
              <span>0{i + 1}</span>
              {name}
            </a>
          ))}
        </div>
      </div>
      <div className="historyFlow">
        <section id="estate" className="chapter">
          <div>
            <small className="eyebrow">
              {t("01   /   Paloh, 1975", "第一章   /   1975 年的巴罗")}
            </small>
            <h2>
              {t("Who would watch over the workers?", "谁来守护胶园里的工友？")}
            </h2>
            <p>
              {t(
                "When Paloh New Village was established in 1950, farming families from the rubber estates along the road to Yong Peng were among its first residents. A generation later, it was on one of Paloh’s estates that the story of Qi Tian Gong began.",
                "1950 年巴罗新村成立，首批居民中，有些是从巴罗通往永平路一带的胶园迁来的农户。过了二十五年，齐天宫的故事也从巴罗的一处胶园说起。",
              )}
              {cite(3)}
            </p>
            <p>
              {t(
                "Temple committee secretary Lin Xinzhu (林新助) recalled that workers were repeatedly injured while clearing land for a rubber plantation in 1975. Villagers suggested asking Li Dechun (李德春), a local spirit medium, to visit the estate.",
                "据齐天宫理事会总务林新助回忆，1975 年，工友在开垦胶园时接连受伤。村民提议，请村里的老乩童李德春到园里来。",
              )}
            </p>
            <p>
              {t(
                "In the account villagers passed down, Li advised Tun Tan Siew Sin (陈修信) to honour Qi Tian Da Sheng, the Great Sage Equal to Heaven, as guardian of the estate.",
                "相传李德春得到神明指点，便向敦陈修信建议，在园里供奉齐天大圣，守护工友平安。",
              )}
              {cite(1, 3)}
            </p>
          </div>
          <figure className="portrait">
            <img
              loading="lazy"
              src="/sage.webp"
              alt={t(
                "The Great Sage in golden armour with his staff",
                "手持金箍棒、身披金甲的齐天大圣",
              )}
            />
            <figcaption>
              {t("Qi Tian Da Sheng · Illustration", "齐天大圣 · 插画")}
            </figcaption>
          </figure>
        </section>
        <section id="shrine" className="chapter">
          <div>
            <small className="eyebrow">
              {t("02   /   A gift of thanks", "第二章   /   酬谢神恩")}
            </small>
            <h2>{t("A shrine outside a village home", "住家门前的小庙")}</h2>
            <p>
              {t(
                "Villagers remembered fewer injuries after that visit. In gratitude, the account goes, Tan gave 500 dollars to build a shrine in front of Li’s home. Anyone in the village could come to pray.",
                "乡亲记得，自那以后，园里的意外渐渐少了。据林新助讲述，敦陈修信为答谢神恩，捐出五百元，在李德春住家前盖了一座小庙，让村民来上香。",
              )}
              {cite(1)}
            </p>
            <p>
              {t(
                "People brought the Great Sage their own worries about illness and family troubles. In 2016, the Paloh New Village Committee gave this story a place in its centenary history, 《百年巴罗华人志》.",
                "从此，家里遇上难事，或有人久病未愈，村民也会来向大圣爷祈愿。2016 年，巴罗新村委员会出版《百年巴罗华人志》，把这段往事写进了〈齐天宫〉一节。",
              )}
              {cite(1, 2)}
            </p>
            <p>
              {t(
                "By the time of a 2022 village study, Qi Tian Gong occupied an acre. The Great Sage remained its principal deity, alongside Xuan Tian Shang Di and Nezha, the Third Prince.",
                "到了 2022 年，拉曼大学的新村调查记载，齐天宫占地一英亩，主祀齐天大圣，也供奉玄天上帝和哪吒三太子等神明。",
              )}
              {cite(3)}
            </p>
            {visit(4, "Visit the main altar in 3D", "走进 3D 主神坛")}
          </div>
          <figure>
            <img
              loading="lazy"
              src="/127321.jpg"
              alt={t(
                "Fruit, candles and folded paper offerings before the red altar wall",
                "红墙神坛前的鲜果、红烛和纸扎供品",
              )}
            />
            <figcaption>
              {t(
                "Offerings at the present-day altar in Paloh",
                "今日的巴罗齐天宫 · 神坛前的供品",
              )}
            </figcaption>
          </figure>
        </section>
        <section id="festivals" className="chapter">
          <div>
            <small className="eyebrow">
              {t("03   /   The festival calendar", "第三章   /   岁时节庆")}
            </small>
            <h2>{t("When the Great Sage turns", "大圣爷何时转身？")}</h2>
            <p>
              {t(
                "Follow the painted steps up past the grotto. Above the railings stands the Great Sage, staff in hand. On an ordinary day you could walk right past without guessing that the statue can turn a full circle.",
                "沿着石洞旁红黄相间的台阶往上走，栏杆上方就是手持金箍棒的大圣爷。平日神像静静伫立，初来的人未必看得出，祂能转动整整一圈。",
              )}
            </p>
            <p>
              {t(
                "The 2022 village study describes a custom of setting the statue in motion for the Great Sage’s birthday and Lunar New Year. It also records two major birthdays in the temple year.",
                "据拉曼大学的调查，只有在大圣爷宝诞或农历新年，庙方才会启动神像旋转。报告还记载了宫里两场重要的宝诞庆典。",
              )}
              {cite(3)}
            </p>
            <dl>
              {[
                [
                  t("3rd day · 3rd lunar month", "农历三月初三"),
                  t("Birthday of Xuan Tian Shang Di", "玄天上帝千秋宝诞"),
                ],
                [
                  t("16th day · 8th lunar month", "农历八月十六"),
                  t("Birthday of the Great Sage", "齐天大圣千秋宝诞"),
                ],
              ].map(([date, name]) => (
                <div key={name}>
                  <dt>{date}</dt>
                  <dd>{name}</dd>
                </div>
              ))}
            </dl>
            {visit(9, "Explore the terrace in 3D", "登上 3D 观景台")}
          </div>
          <figure className="historyFilm">
            <video
              controls
              playsInline
              muted
              preload="none"
              poster="/terrace-sage.jpg"
              src="/terrace-sage.mp4"
              aria-label={t(
                "A view up the painted steps to the Great Sage",
                "从彩色台阶仰望大圣爷",
              )}
            />
            <figcaption>
              {t(
                "Looking up from the steps · Silent walkthrough, 6 seconds",
                "沿石阶仰望大圣爷 · 6 秒无声实景",
              )}
            </figcaption>
          </figure>
        </section>
        <section id="community" className="chapter">
          <div>
            <small className="eyebrow">
              {t("04   /   October 2025", "第四章   /   2025 年 10 月")}
            </small>
            <h2>{t("A birthday dinner for Paloh", "一席平安宴，三所华小")}</h2>
            <p>
              {t(
                "Fifty years after the prayer on the estate, people in Paloh gathered for a peace banquet to mark the Great Sage’s birthday. That evening, three local Chinese primary schools shared a gift of RM900 from the temple committee.",
                "从胶园祈安算起，五十年后，巴罗乡亲又为大圣爷宝诞围坐一堂。据当时报章摘要，齐天宫理事会在平安宴上捐出合共 900 令吉，惠及巴罗、圣德和育民三所华小。",
              )}
              {cite(4)}
            </p>
            <p>
              {t(
                "The three schools were SJK(C) Paloh, SJK(C) Sentral Paloh and SJK(C) Yu Ming. Residents and local businesses also raised more than RM10,000 that night for the centenary of SJK(C) Paloh, which traces its beginnings to 1926.",
                "同一晚，热心乡亲和商家也为巴罗华小百年校庆基金筹得逾一万令吉。这所学校的前身育英学校，早在 1926 年便开课了。",
              )}
              {cite(3, 4, 5)}
            </p>
            <p>
              {t(
                "The first gift in the story gave neighbours a place to gather. Fifty years later, those neighbours were giving back to the town’s children.",
                "当年的一笔捐款，让乡亲有了相聚祈福的地方。五十年后，大家又在平安宴上，为镇里的孩子出一份力。",
              )}
            </p>
            {visit(1, "Step into the forecourt in 3D", "走进 3D 前庭")}
          </div>
          <figure>
            <img
              loading="lazy"
              src="/127319.jpg"
              alt={t(
                "People gathering by the red columns of the covered forecourt",
                "乡亲聚在前庭的红柱旁",
              )}
            />
            <figcaption>
              {t(
                "A gathering in the temple forecourt, 2026",
                "齐天宫前庭的乡亲，2026 年",
              )}
            </figcaption>
          </figure>
        </section>
      </div>
      <section className="historyRecords" id="sources">
        <div>
          <div>
            <BookOpen color="var(--red)" size={27} />
            <h2>{t("Sources & notes", "史料与说明")}</h2>
            <p>
              {t(
                "The origin story comes from a recollection in Paloh’s village history. The names of the secretary and spirit medium appear here in Mandarin pinyin. The sources trace the first prayers to 1975 but give no precise date for the shrine’s completion or for the installation of the rotating statue.",
                "缘起据地方志所收录的口述整理。资料把胶园祈安追溯到 1975 年，小庙落成及旋转神像安座的确切日期仍待考证。",
              )}
            </p>
          </div>
          <ol>
            {refs.map(([url, name, note], i) => (
              <li key={url} id={"record-" + (i + 1)}>
                <a target="_blank" rel="noreferrer" href={url}>
                  {name}
                  <ArrowUpRight size={16} />
                </a>
                <p>{note}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <a href="#beginnings" className="historyTop">
        {t("Back to the beginning", "回到故事开头")} <ArrowUp size={16} />
      </a>
    </main>
  );
}
