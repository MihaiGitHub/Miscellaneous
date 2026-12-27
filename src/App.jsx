import "./App.css";

function App() {
  let message = "Bye there!!!";

  if (Math.random() > 0.5) {
    message = "Hello there!";
  }

  return (
    <>
      <section id="center">
        <div>Miscellaneous</div>
        <div>{message}</div>
      </section>

      <div className="ticks"></div>
      <section id="spacer"></section>
    </>
  );
}

export default App;
