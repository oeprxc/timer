import Header from "./Components/Header.tsx";

const App = () => {
  const onToggle = () => {
    console.log("Clicked");
  };

  return (
    <>
      <Header isRunning={true} onToggle={onToggle}>
        ReactTimer
      </Header>

      <div className="appMain"></div>
    </>
  );
};
export default App;
