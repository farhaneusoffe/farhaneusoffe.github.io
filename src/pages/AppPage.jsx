import AppHeroArt from '../components/art/AppHeroArt.jsx';
import MomojiSets from '../components/interactive/MomojiSets.jsx';

export default function AppPage() {
  return (
    <>
    <section className="panel cs-hero">
      <div className="grid">
        <div>
          <span className="eyebrow">Circle app</span>
          <h1>The family app behind myFirst digital devices</h1>
          <p className="lead">Circle lets parents see where their children are, talk to them and share the day, all in one place. I have designed it since 2023.</p>
        </div>
        <div className="hero-result">
          <strong>100K+</strong>
          <span>downloads on Google Play</span>
          <dl>
            <dt>Role</dt>
            <dd>UI/UX Lead</dd>
            <dt>Since</dt>
            <dd>2023</dd>
            <dt>Award</dt>
            <dd>IFA Innovation Award 2026 Honoree</dd>
          </dl>
        </div>
      </div>
      <div className="wrap">
        <AppHeroArt />
      </div>
    </section>
    <section className="section">
      <div className="wrap">
        <div className="statement">
          <span className="eyebrow">The problem</span>
          <h3>Children get their first digital device long before their first social app. Families need one safe place to stay in touch.</h3>
        </div>
      </div>
    </section>
    <section className="section">
      <div className="wrap">
        <div className="narrow">
          <span className="eyebrow">The solution</span>
          <h3>Location, chat and sharing in one app</h3>
          <p className="soft">Children don't need thousands of followers, only the people who matter most. Circle puts the child in the middle, with family closest, and only contacts a parent has approved can call or message them.</p>
        </div>
        <div style={{ marginTop: "40px" }}>
          <div className="social-circle">
            <svg className="sc-svg" viewBox="0 0 600 600" role="img" aria-label="A child at the centre of four rings: family closest, then besties, then friends, then acquaintances. A dashed line around them marks the contacts a parent has approved. Strangers sit outside it.">
              <circle cx="44" cy="52" r="8" fill="#d6d8de"></circle>
              <circle cx="78" cy="30" r="8" fill="#d6d8de"></circle>
              <circle cx="30" cy="96" r="8" fill="#d6d8de"></circle>
              <circle cx="556" cy="46" r="8" fill="#d6d8de"></circle>
              <circle cx="522" cy="24" r="8" fill="#d6d8de"></circle>
              <circle cx="568" cy="92" r="8" fill="#d6d8de"></circle>
              <circle cx="40" cy="548" r="8" fill="#d6d8de"></circle>
              <circle cx="80" cy="572" r="8" fill="#d6d8de"></circle>
              <circle cx="560" cy="552" r="8" fill="#d6d8de"></circle>
              <circle cx="524" cy="576" r="8" fill="#d6d8de"></circle>
              <circle cx="574" cy="508" r="8" fill="#d6d8de"></circle>
              <circle cx="300" cy="300" r="262" fill="none" stroke="#8246af" strokeWidth="2" strokeDasharray="6 8"></circle>
              <circle cx="300" cy="300" r="240" fill="#f3ebfa"></circle>
              <circle cx="300" cy="300" r="184" fill="#e2d0f2"></circle>
              <circle cx="300" cy="300" r="128" fill="#c3a2e2"></circle>
              <circle cx="300" cy="300" r="74" fill="#8246af"></circle>
              <g className="sc-lab">
                <text x="300" y="95" fill="#6a3594">Acquaintances</text>
                <text x="300" y="151" fill="#6a3594">Friends</text>
                <text x="300" y="206" fill="#4e2470">Besties</text>
                <text x="300" y="250" fill="#fff" className="sm">Family</text>
              </g>
              <g>
                <circle cx="250.2" cy="323.2" r="18" fill="#fff"></circle>
                <image href="assets/tiles/avatar-hannah.png" x="235.2" y="308.2" width="30" height="30" clipPath="circle(15px at 15px 15px)" preserveAspectRatio="xMidYMid slice"></image>
                <circle cx="250.2" cy="323.2" r="16" fill="none" stroke="#8246af" strokeWidth="3"></circle>
              </g>
              <g>
                <circle cx="349.8" cy="323.2" r="18" fill="#fff"></circle>
                <image href="assets/tiles/kid-emily.png" x="334.8" y="308.2" width="30" height="30" clipPath="circle(15px at 15px 15px)" preserveAspectRatio="xMidYMid slice"></image>
                <circle cx="349.8" cy="323.2" r="16" fill="none" stroke="#8246af" strokeWidth="3"></circle>
              </g>
              <circle cx="300.0" cy="355.0" r="10" fill="#FFB81C" stroke="#fff" strokeWidth="3"></circle>
              <circle cx="212.5" cy="249.5" r="11" fill="#00B5E2" stroke="#fff" strokeWidth="3"></circle>
              <circle cx="387.5" cy="249.5" r="11" fill="#FF4757" stroke="#fff" strokeWidth="3"></circle>
              <circle cx="265.5" cy="394.9" r="11" fill="#78BE20" stroke="#fff" strokeWidth="3"></circle>
              <circle cx="149.3" cy="340.4" r="10" fill="#FFB81C" stroke="#fff" strokeWidth="3"></circle>
              <circle cx="450.7" cy="340.4" r="10" fill="#00B5E2" stroke="#fff" strokeWidth="3"></circle>
              <circle cx="199.7" cy="180.5" r="10" fill="#78BE20" stroke="#fff" strokeWidth="3"></circle>
              <circle cx="400.3" cy="180.5" r="10" fill="#FF4757" stroke="#fff" strokeWidth="3"></circle>
              <circle cx="327.1" cy="453.6" r="10" fill="#a85be3" stroke="#fff" strokeWidth="3"></circle>
              <circle cx="95.2" cy="245.1" r="9" fill="#c9a5e6" stroke="#fff" strokeWidth="3"></circle>
              <circle cx="504.8" cy="245.1" r="9" fill="#c9a5e6" stroke="#fff" strokeWidth="3"></circle>
              <circle cx="126.3" cy="421.6" r="9" fill="#c9a5e6" stroke="#fff" strokeWidth="3"></circle>
              <circle cx="473.7" cy="421.6" r="9" fill="#c9a5e6" stroke="#fff" strokeWidth="3"></circle>
              <circle cx="194.0" cy="483.6" r="9" fill="#c9a5e6" stroke="#fff" strokeWidth="3"></circle>
              <circle cx="406.0" cy="483.6" r="9" fill="#c9a5e6" stroke="#fff" strokeWidth="3"></circle>
              <circle cx="194.0" cy="116.4" r="9" fill="#c9a5e6" stroke="#fff" strokeWidth="3"></circle>
              <circle cx="406.0" cy="116.4" r="9" fill="#c9a5e6" stroke="#fff" strokeWidth="3"></circle>
              <circle cx="300" cy="300" r="40" fill="#fff"></circle>
              <image href="assets/tiles/avatar-andrew.png" x="265" y="265" width="70" height="70" clipPath="circle(35px at 35px 35px)" preserveAspectRatio="xMidYMid slice"></image>
              <g className="sc-note">
                <rect x="226" y="547" width="148" height="30" rx="15" fill="#fff" stroke="#8246af" strokeWidth="2"></rect>
                <text x="300" y="567" fill="#6a3594">Parent-approved</text>
              </g>
            </svg>
            <ol className="sc-legend">
              <li>
                <i style={{ background: "#8246af" }}></i>
                <div><b>Family</b>Parents, brothers and sisters. The closest ring.</div>
              </li>
              <li>
                <i style={{ background: "#c3a2e2" }}></i>
                <div><b>Besties</b>The few friends a child is closest to.</div>
              </li>
              <li>
                <i style={{ background: "#e2d0f2" }}></i>
                <div><b>Friends</b>Classmates and friends from activities.</div>
              </li>
              <li>
                <i style={{ background: "#f3ebfa", boxShadow: "inset 0 0 0 1px #c9a5e6" }}></i>
                <div><b>Acquaintances</b>People they know a little.</div>
              </li>
              <li className="out">
                <i></i>
                <div><b>Everyone else</b>Outside the Circle. They can't call or message a child.</div>
              </li>
            </ol>
          </div>
        </div>
      </div>
      <div style={{ marginTop: "48px" }}></div>
      <div className="features" tabIndex="0" role="group" aria-label="Location, chat and sharing in one app. Scroll sideways for more.">
        <article className="feature">
          <span className="eyebrow">Home map</span>
          <p>Open the app and see where everyone is.</p>
          <div className="screen ">
            <img src="assets/current/map.jpg?v=3" alt="The Circle home map, with each child shown as a photo pin" loading="lazy" />
          </div>
        </article>
        <article className="feature">
          <span className="eyebrow">One child at a time</span>
          <p>Tap a child to call, message or check on them.</p>
          <div className="screen ">
            <img src="assets/current/focus-child.jpg?v=3" alt="The map focused on Andrew, with buttons to call, video call or message him and his address below" loading="lazy" />
          </div>
        </article>
        <article className="feature">
          <span className="eyebrow">Chats</span>
          <p>Simple messaging with text, voice notes and photos.</p>
          <div className="screen ">
            <img src="assets/current/chat.jpg" alt="A chat between parent and child" loading="lazy" />
          </div>
        </article>
        <article className="feature">
          <span className="eyebrow">Family groups</span>
          <p>Group chats where each person is easy to tell apart.</p>
          <div className="screen ">
            <img src="assets/current/group-chat.jpg" alt="A family group chat" loading="lazy" />
          </div>
        </article>
        <article className="feature">
          <span className="eyebrow">Feed</span>
          <p>Share the best parts of the day and cheer each other on.</p>
          <div className="screen ">
            <img src="assets/current/feed.jpg?v=2" alt="A post from Andrew in the Circle feed, with voice and text ShoutOuts under the photo, a comments button and a count of seven reactions" loading="lazy" />
          </div>
        </article>
        <article className="feature">
          <span className="eyebrow">Notifications</span>
          <p>Arrivals, activity and safety alerts in one list.</p>
          <div className="screen ">
            <img src="assets/current/notifications.jpg" alt="Notifications list" loading="lazy" />
          </div>
        </article>
        <article className="feature">
          <span className="eyebrow">Child settings</span>
          <p>Each child's features and every device they use, in one place.</p>
          <div className="screen ">
            <img src="assets/current/child-settings.jpg?v=2" alt="Andrew's settings: his profile, six features including Contacts, Safe Zones and Class Mode, and a list of his three devices" loading="lazy" />
          </div>
        </article>
      </div>
    </section>
    <section className="section">
      <div className="wrap">
        <div className="narrow">
          <span className="eyebrow">A feature I introduced</span>
          <h3>Momoji: a fun way to nudge your child</h3>
          <p className="soft">Working with my product manager, I introduced Momoji, animated emoji with funny sounds and haptics that replaced Circle's static stickers, so a parent can reach their child in a fun, lively way without needing the right words.</p>
        </div>
        <div className="momoji-panel" style={{ marginTop: "32px" }}>
          <div className="momoji-places">
            <figure>
              <div className="screen">
                <img src="assets/current/momoji-chat.jpg?v=2" alt="A chat with Andrew, with the Momoji tab open in the keyboard. One Momoji is being sent again and again, flying up the chat with a counter showing 17" loading="lazy" />
              </div>
              <figcaption><b>In a chat</b>From the Momoji tab in the keyboard</figcaption>
            </figure>
            <figure>
              <div className="screen">
                <img src="assets/current/map-momoji.jpg" alt="The map focused on Andrew, with Momoji flying up from the row above his name and a counter showing 3" loading="lazy" />
              </div>
              <figcaption><b>On the map</b>From the row above a child's name</figcaption>
            </figure>
          </div>
        </div>
        <div className="narrow center" style={{ marginTop: "64px" }}>
          <h4>36 Momoji in three sets</h4>
          <p className="soft">The sets work like a small game. The best Momoji stay locked until a family has enough contacts in their Circle: 5, then 15, then 30. Hover or tap one to play it.</p>
        </div>
        <MomojiSets />
        <div className="decide">
          <article className="decision">
            <span className="num momoji-num">
              <img src="assets/momoji/small/rainbow poop.gif" alt="" loading="lazy" />
            </span>
            <div>
              <h4>A playful nudge, with more to unlock</h4>
              <dl>
                <dt>What I saw</dt>
                <dd>Sometimes a parent wants to reach their child but does not know what to say. So they send no chat and make no call. The only playful option was a static sticker.</dd>
                <dt>What I chose</dt>
                <dd>Introduce Momoji in place of static stickers, and let parents send, or even spam, them. Each one is animated and plays a funny sound, so it works as a lively nudge that needs no words.</dd>
                <dt>The game</dt>
                <dd>I made it a little gamified. The best Momoji stay locked until a family has enough contacts: 5, then 15, then 30. To unlock them, people invite more family and friends, which is meant to grow the number of registered users.</dd>
                <dt>What happened</dt>
                <dd>Chats and conversations between parents and children have increased since Momoji was introduced. All three sets and hold to spam are live in Circle today.</dd>
              </dl>
            </div>
          </article>
        </div>
      </div>
    </section>
    <section className="section">
      <div className="wrap">
        <div className="narrow">
          <span className="eyebrow">More features I designed</span>
          <h3>Reactions and Habit Trainer</h3>
        </div>
        <div className="duo" style={{ marginTop: "32px" }}>
          <article className="feature">
            <span className="eyebrow">Reactions</span>
            <p>A quick way to cheer on a post. Hold a photo, then slide to pick a reaction.</p>
            <div className="screen ">
              <img src="assets/current/reactions.jpg" alt="A post from Andrew in the Circle feed, with a row of five reactions over the photo and the hint Slide to choose a quick shoutout" loading="lazy" />
            </div>
          </article>
          <article className="feature">
            <span className="eyebrow">Habit Trainer</span>
            <p>Turns everyday routines into small wins. Parents set habits for each child, like brushing teeth or homework, and see progress at a glance.</p>
            <div className="screen ">
              <img src="assets/current/habit-trainer.jpg" alt="The Habit Trainer screen, listing each child's habits such as Brush teeth, Exercise and Study or Homework, each with a progress ring" loading="lazy" />
            </div>
          </article>
        </div>
      </div>
    </section>
    <section className="section">
      <div className="wrap">
        <div className="narrow">
          <span className="eyebrow">Background</span>
          <h3>From a tracking app to an ecosystem</h3>
          <p className="soft">I have designed Circle across the myFirst products since 2023, working with product managers, engineers and QA on mobile UI, flows and interaction patterns.</p>
          <p className="soft">When I joined, Circle was mainly about how a parent tracks, calls and messages their child. It has become more than that. As the range of myFirst digital devices has grown to include cameras and frames, Circle has become the ecosystem that keeps all of them connected.</p>
          <p className="soft">My role grew with it. I started out designing screens, and now I own the Circle app's design, which is what led to my role as UI/UX Lead. I am one of a design team of four, and I lead and mentor a junior designer.</p>
        </div>
      </div>
    </section>
    <section className="section">
      <div className="wrap">
        <div className="narrow">
          <span className="eyebrow">Results</span>
          <h3>Used by families, recognised by the industry</h3>
          <p className="soft">Circle has been on the App Store since 2022 and is also on Google Play. It has passed 100,000 downloads on Google Play and was named an IFA Innovation Award 2026 Honoree. The app and the digital devices it runs with were shown at CES 2025 and CES 2026.</p>
          <div className="stats">
            <div className="stat">
              <strong>100K+</strong>
              <span>downloads on Google Play</span>
            </div>
            <div className="stat">
              <strong>IFA 2026</strong>
              <span>Innovation Award Honoree</span>
            </div>
            <div className="stat">
              <strong>CES</strong>
              <span>shown in 2025 and 2026</span>
            </div>
          </div>
          <p className="soft" style={{ fontSize: "14px", lineHeight: "20px", marginTop: "16px" }}>Download figure as of December 2026.</p>
          <p className="soft" style={{ marginTop: "24px" }}>These are results for the whole product. Two results come from my own design work. Chats between parents and children increased after I introduced Momoji. And in MinoPedia, a feature inside Circle, a redesigned setup took insights sent to parents from 61 to 836 a month.</p>
          <div className="actions" style={{ marginTop: "16px" }}>
            <a className="button outline" href="mino.html">Read the MinoPedia case study</a>
          </div>
        </div>
      </div>
    </section>
    <section className="section">
      <div className="wrap">
        <div className="statement">
          <span className="eyebrow">What's next</span>
          <h3>The next version rebuilds Circle around five tabs, one for each thing families do.</h3>
        </div>
      </div>
    </section>
    <section className="section">
      <div className="wrap">
        <div className="narrow">
          <span className="eyebrow">The refactor, in progress</span>
          <h3>One clear structure, one visual language</h3>
          <p className="soft">Circle grew feature by feature, so some things live in different places with different looks. The refactor sorts everything into Map, Chats, Feed, Devices and Settings, and rebuilds each screen from the design system. This film follows one parent through a day with it.</p>
        </div>
        <div className="film" style={{ marginTop: "32px" }}>
          <video controls preload="none" poster="assets/video/one-day-poster.jpg?v=20261211225754" src="assets/video/one-day.mp4?v=20261211225754" aria-label="One day with Circle, a film of about a minute and a half"></video>
        </div>
        <div className="actions center" style={{ marginTop: "32px" }}>
          <a className="button outline" href="https://circle-refactor-mvp.nadzmifarhan.chatgpt.site/" target="_blank" rel="noopener">Explore the new Circle</a>
        </div>
      </div>
    </section>
    <section className="section">
      <div className="wrap">
        <div className="narrow">
          <span className="eyebrow">Key decisions</span>
          <h3>Three decisions behind the new Circle</h3>
          <p className="soft">The new Circle is a working prototype and has not shipped yet, so these decisions do not have results. They show how I am thinking about the next version.</p>
        </div>
        <div className="decide">
          <article className="decision">
            <span className="num">1</span>
            <div>
              <h4>Five named tabs in place of four icons</h4>
              <div className="bars-pair">
                <figure>
                  <img src="assets/screens/tabbar-old.png" alt="Today's tab bar: four icons with no labels" loading="lazy" />
                  <figcaption>Today</figcaption>
                </figure>
                <figure>
                  <img src="assets/screens/tabbar-new.png" alt="The new tab bar: Map, Chats, Feed, Devices and Settings, each with a label" loading="lazy" />
                  <figcaption>Next</figcaption>
                </figure>
              </div>
              <dl>
                <dt>What I saw</dt>
                <dd>Circle grew feature by feature. The feed and the devices had no tab of their own.</dd>
                <dt>What I chose</dt>
                <dd>Map, Chats, Feed, Devices and Settings, each with its name under the icon.</dd>
                <dt>The trade-off</dt>
                <dd>Things move for people who know the app today, so a short tour on first open shows where they went.</dd>
              </dl>
            </div>
          </article>
          <article className="decision">
            <span className="num">2</span>
            <div>
              <h4>A map that says what is private</h4>
              <dl>
                <dt>What I saw</dt>
                <dd>Parents thought their own location was being shared.</dd>
                <dt>What I chose</dt>
                <dd>Tap the blue dot and it answers in plain words: "You. Only visible to you."</dd>
                <dt>The detail</dt>
                <dd>The dot stays plain, with no photo or name.</dd>
              </dl>
            </div>
          </article>
          <article className="decision">
            <span className="num">3</span>
            <div>
              <h4>A shorter tab bar for children</h4>
              <dl>
                <dt>What I saw</dt>
                <dd>A child who signs in has no access to the map.</dd>
                <dt>What I chose</dt>
                <dd>Children get four tabs and parents get five.</dd>
                <dt>Why</dt>
                <dd>A tab that cannot be opened is only noise.</dd>
              </dl>
            </div>
          </article>
        </div>
      </div>
    </section>
    <section className="section">
      <div className="wrap">
        <div className="more">
          <a href="system.html">
            <span>Next case study</span>
            <strong>Circle Design System</strong>
          </a>
          <a href="mino.html">
            <span>Also see</span>
            <strong>MinoPedia</strong>
          </a>
        </div>
      </div>
    </section>
    </>
  );
}
