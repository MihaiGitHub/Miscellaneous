import "./App.css";

function App() {
  let message = "Bye there!!!";

  if (Math.random() > 0.5) {
    message = "Hello there!";
  }

  return (
    <>
      <section id="center">
        <div className="title">Miscellaneous</div>
        <div>{message}</div>
        <div>
          <textarea autoFocus />
          <input maxLength={5} />
        </div>
      </section>

      <div className="ticks"></div>
      <section id="spacer"></section>
    </>
  );
}

export default App;
