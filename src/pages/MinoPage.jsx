import MinoHeroArt from '../components/art/MinoHeroArt.jsx';

export default function MinoPage() {
  return (
    <>
    <section className="panel cs-hero">
      <div className="grid">
        <div>
          <span className="eyebrow">MinoPedia</span>
          <h1>Meet Mino, a curious child's first AI companion</h1>
          <p className="lead">MinoPedia is where a child can ask Mino anything and get answers that are safe and easy to understand. Parents shape how Mino speaks and see what matters.</p>
        </div>
        <div className="hero-result">
          <strong>61 <small>to</small> 836</strong>
          <span>parent insights a month, after the setup redesign</span>
          <dl>
            <dt>Role</dt>
            <dd>UI/UX Lead</dd>
            <dt>Year</dt>
            <dd>2026</dd>
          </dl>
        </div>
      </div>
      <div className="wrap">
        <MinoHeroArt />
      </div>
    </section>
    <section className="section">
      <div className="wrap">
        <div className="statement">
          <span className="eyebrow">The problem</span>
          <h3>Children are full of questions and need a safe place to ask them. Parents need to know that place is safe, and to stay in the loop.</h3>
        </div>
      </div>
    </section>
    <section className="section">
      <div className="wrap">
        <div className="narrow">
          <span className="eyebrow">The solution</span>
          <h3>A chat that feels like talking to a friend</h3>
        </div>
      </div>
      <div className="features" tabIndex="0" role="group" aria-label="A chat that feels like talking to a friend. Scroll sideways for more.">
        <article className="feature">
          <span className="eyebrow">A friendly hello</span>
          <p>One dialog introduces MinoPedia and Mino in two short lines, with a clear way to say not now.</p>
          <div className="screen ">
            <img src="assets/minopedia/intro.png" alt="A dialog introducing MinoPedia" loading="lazy" />
          </div>
        </article>
        <article className="feature">
          <span className="eyebrow">Ask anything</span>
          <p>Mino greets the child by name and asks what they are curious about.</p>
          <div className="screen ">
            <img src="assets/minopedia/start.png" alt="MinoPedia start screen" loading="lazy" />
          </div>
        </article>
        <article className="feature">
          <span className="eyebrow">Answers made for kids</span>
          <p>Short paragraphs, simple words and a question back to keep the child thinking.</p>
          <div className="screen ">
            <img src="assets/minopedia/answered.png" alt="MinoPedia answering with a story" loading="lazy" />
          </div>
        </article>
        <article className="feature">
          <span className="eyebrow">Whisper mode</span>
          <p>A chat that is not saved and disappears when it is closed.</p>
          <div className="screen ">
            <img src="assets/minopedia/whisper.png" alt="Whisper mode" loading="lazy" />
          </div>
        </article>
        <article className="feature">
          <span className="eyebrow">Past conversations</span>
          <p>Every chat is kept in a simple list a child can search.</p>
          <div className="screen ">
            <img src="assets/minopedia/history.png" alt="Conversation history" loading="lazy" />
          </div>
        </article>
      </div>
    </section>
    <section className="section">
      <div className="wrap">
        <div className="narrow">
          <span className="eyebrow">For parents</span>
          <h3>Parents set the tone and stay in the loop</h3>
          <p className="soft">Parents manage MinoPedia from Settings, one child at a time. A short setup lets them choose how Mino should speak and how it should help. After that they can tell it more about their child, and see what their child is curious about without reading every chat.</p>
        </div>
        <div className="showcase full" style={{ marginTop: "32px" }}>
          <figure><div className="screen "><img src="assets/minopedia/p-intro.png" alt="A dialog introducing MinoPedia to a parent in Settings" loading="lazy" /></div>Meet MinoPedia</figure>
          <figure><div className="screen "><img src="assets/minopedia/p-tone.png" alt="A setup step asking what personality Mino should have, with Fun and playful chosen" loading="lazy" /></div>Choose a personality</figure>
          <figure><div className="screen "><img src="assets/minopedia/p-info.png" alt="A list of things a parent has told Mino about their child" loading="lazy" /></div>Tell it about your child</figure>
          <figure><div className="screen "><img src="assets/minopedia/p-dashboard2.png" alt="A parent view with a switch for MinoPedia, topics the child cares about and what Mino noticed" loading="lazy" /></div>See what matters</figure>
        </div>
      </div>
    </section>
    <section className="section">
      <div className="wrap">
        <div className="narrow">
          <span className="eyebrow">Key decisions</span>
          <h3>Three decisions that shaped MinoPedia</h3>
        </div>
        <div className="decide">
          <article className="decision">
            <span className="num">1</span>
            <div>
              <h4>From a long chat to three quick choices</h4>
              <dl>
                <dt>What I saw</dt>
                <dd>The first setup was a conversation. Mino asked open questions and parents typed every answer. It felt friendly, but it was confusing and took too long.</dd>
                <dt>What I chose</dt>
                <dd>Three questions with ready-made answers to tap, and a box for anything a parent wants to add in their own words.</dd>
                <dt>What happened</dt>
                <dd>The new setup went out in October. Insights sent to parents rose from 61 to 836 in a month.</dd>
              </dl>
              <div className="showcase full" style={{ marginTop: "32px" }}>
                <figure><div className="screen "><img src="assets/minopedia/old-chat-typing.png" alt="The old onboarding: a chat where Mino asks open questions and the parent types long answers" loading="lazy" /></div>Before: type every answer</figure>
                <figure><div className="screen "><img src="assets/minopedia/p-tone.png" alt="The new onboarding: a question with three choices to tap" loading="lazy" /></div>After: tap a choice</figure>
              </div>
              <figure className="chart" style={{ marginTop: "24px" }}>
                <figcaption>
                  <strong>Insights sent to parents, per month</strong>
                  <span>April to October 2026</span>
                </figcaption>
                <div className="chart-plot">
                  <p className="chart-note">Late October: 842 children chatted in 2 weeks</p>
                  <div className="bars">
                    <div className="bar-col">
                      <span className="bar-val">4</span>
                      <div className="cbar" tabIndex="0" role="img" aria-label="Apr 2026: 4 insights" data-tip="Apr 2026: 4 insights" style={{ height: "2px" }}></div>
                      <span className="bar-x">Apr</span>
                    </div>
                    <div className="bar-col">
                      <span className="bar-val">55</span>
                      <div className="cbar" tabIndex="0" role="img" aria-label="May 2026: 55 insights" data-tip="May 2026: 55 insights" style={{ height: "16px" }}></div>
                      <span className="bar-x">May</span>
                    </div>
                    <div className="bar-col">
                      <span className="bar-val">71</span>
                      <div className="cbar" tabIndex="0" role="img" aria-label="Jun 2026: 71 insights" data-tip="Jun 2026: 71 insights" style={{ height: "20px" }}></div>
                      <span className="bar-x">Jun</span>
                    </div>
                    <div className="bar-col">
                      <span className="bar-val">94</span>
                      <div className="cbar" tabIndex="0" role="img" aria-label="Jul 2026: 94 insights" data-tip="Jul 2026: 94 insights" style={{ height: "27px" }}></div>
                      <span className="bar-x">Jul</span>
                    </div>
                    <div className="bar-col">
                      <span className="bar-val">48</span>
                      <div className="cbar" tabIndex="0" role="img" aria-label="Aug 2026: 48 insights" data-tip="Aug 2026: 48 insights" style={{ height: "14px" }}></div>
                      <span className="bar-x">Aug</span>
                    </div>
                    <div className="bar-col">
                      <span className="bar-val">61</span>
                      <div className="cbar" tabIndex="0" role="img" aria-label="Sep 2026: 61 insights" data-tip="Sep 2026: 61 insights" style={{ height: "18px" }}></div>
                      <span className="bar-x">Sep</span>
                    </div>
                    <div className="bar-col">
                      <span className="bar-val">836</span>
                      <div className="cbar" tabIndex="0" role="img" aria-label="Oct 2026: 836 insights" data-tip="Oct 2026: 836 insights" style={{ height: "240px" }}></div>
                      <span className="bar-x">Oct</span>
                    </div>
                  </div>
                </div>
                <details>
                  <summary>See the numbers as a table</summary>
                  <table>
                    <thead>
                      <tr>
                        <th scope="col">Month</th>
                        <th scope="col">Insights sent</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <th scope="row">Apr 2026</th>
                        <td>4</td>
                      </tr>
                      <tr>
                        <th scope="row">May 2026</th>
                        <td>55</td>
                      </tr>
                      <tr>
                        <th scope="row">Jun 2026</th>
                        <td>71</td>
                      </tr>
                      <tr>
                        <th scope="row">Jul 2026</th>
                        <td>94</td>
                      </tr>
                      <tr>
                        <th scope="row">Aug 2026</th>
                        <td>48</td>
                      </tr>
                      <tr>
                        <th scope="row">Sep 2026</th>
                        <td>61</td>
                      </tr>
                      <tr>
                        <th scope="row">Oct 2026</th>
                        <td>836</td>
                      </tr>
                    </tbody>
                  </table>
                </details>
              </figure>
            </div>
          </article>
          <article className="decision">
            <span className="num">2</span>
            <div>
              <h4>Mino lives where children already chat</h4>
              <dl>
                <dt>What I saw</dt>
                <dd>Children already know how to message a parent in Circle.</dd>
                <dt>What I chose</dt>
                <dd>Mino sits in the chat list like any other contact.</dd>
                <dt>Why</dt>
                <dd>A child opens it the same way they open any chat, so there is nothing new to learn.</dd>
              </dl>
            </div>
          </article>
          <article className="decision">
            <span className="num">3</span>
            <div>
              <h4>Parents see what matters, not every message</h4>
              <dl>
                <dt>What I saw</dt>
                <dd>Parents need to know MinoPedia is safe and to stay in the loop.</dd>
                <dt>What I chose</dt>
                <dd>A parent view with the topics their child cares about and what Mino noticed.</dd>
                <dt>Why</dt>
                <dd>Parents stay informed without reading every chat.</dd>
              </dl>
            </div>
          </article>
        </div>
      </div>
    </section>
    <section className="section">
      <div className="wrap">
        <div className="more">
          <a href="yearbook.html">
            <span>Next case study</span>
            <strong>Yearbook 2026</strong>
          </a>
          <a href="app.html">
            <span>Also see</span>
            <strong>Circle app</strong>
          </a>
        </div>
      </div>
    </section>
    </>
  );
}
