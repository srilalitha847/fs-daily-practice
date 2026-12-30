function App() {
  function handleKeyDown(event) {
    console.log("Key pressed:", event.key);
  }
 
  return (
    <input
      type="text"
      onKeyDown={handleKeyDown}
      placeholder="Press any key"
    />
  );
}
 
export default App;
