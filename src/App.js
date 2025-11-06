import logo from './logo.svg';
import './App.css';

function CreateWebpageFramework() {
  return (
    <div className="main-container">
      <header className="header">
        <div className="logoExample-container">
        </div>
        <h2 className="app-title">Blog name</h2>
        <ul className="nav-links">
          <li></li>
          <li></li>
          <li></li>
          <li></li>
        </ul>
      </header>

      <div className="main">
        <section className="intro-section">
          <h4> Full-width banner image example </h4>
        </section>

        <div className="main-content">
          <section className="blog-examples-section">
            <h3 className='main-title'>Blog Examples</h3>
            <div class="news-list">
              <div className="blog-example">
              </div>
              <div className="blog-example">
              </div>
              <div className="blog-example">
              </div>
              <div className="blog-example">
              </div>
            </div>
          </section>

          <aside className="sidebar">
            <h3 className="main-title">News</h3>
            <div className='newsCard-example'>
            </div>
            <div className='newsCard-example'>
            </div>
            <div className='newsCard-example'>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}

export default CreateWebpageFramework;