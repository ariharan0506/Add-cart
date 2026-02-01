import React, { useState } from "react";

function Event() {
  const [input, setInput] = useState("");
  const [log, setLog] = useState([]);
  const [fileName, setFileName] = useState("");
  const [isHovering, setIsHovering] = useState(false);

  const logEvent = (e, extra = {}) => {
    const logItem = {
      type: e.type,
      target: e.target.tagName,
      value: e.target.value || null,
      name: e.target.name || null,
      checked: e.target.checked ?? null,
      key: e.key || null,
      file: extra.file || null,
      time: new Date().toLocaleTimeString()
    };
    console.log(logItem)
    setLog(prev => [logItem, ...prev]);
  };

  const handleInputChange = (e) => {
    setInput(e.target.value);
    logEvent(e);
  };

  const handleKeyDown = (e) => {
    logEvent(e);
    if (e.key === "Enter") {
      alert("Enter key pressed");
    }
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    logEvent(e);
    alert("Form submitted: " + input);
  };

  const handleCopy = (e) => {
    logEvent(e);
    alert("Copied!");
  };

  const handlePaste = (e) => {
    logEvent(e);
    alert("Pasted: " + e.clipboardData.getData("text"));
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    setFileName(file.name);
    logEvent(e, { file: file.name });
  };

  const handleDrop = (e) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    setFileName(file.name);
    logEvent(e, { file: file.name });
  };

  return (
    <div className="App" style={{ padding: "2rem", fontFamily: "sans-serif" }}>
      <h2>🧠 React Event Playground</h2>

      <form onSubmit={handleFormSubmit}>
        <div>
          <input
            name="textInput"
            type="text"
            value={input}
            onChange={handleInputChange}
            onFocus={logEvent}
            onBlur={logEvent}
            onKeyDown={handleKeyDown}
            onCopy={handleCopy}
            onPaste={handlePaste}
            placeholder="Type something..."
          />
        </div>

        <div style={{ marginTop: "1rem" }}>
          <label>
            <input
              type="checkbox"
              name="subscribe"
              onChange={logEvent}
            /> Subscribe
          </label>

          <label style={{ marginLeft: "1rem" }}>
            <input
              type="radio"
              name="gender"
              value="male"
              onChange={logEvent}
            /> Male
          </label>
          <label style={{ marginLeft: "1rem" }}>
            <input
              type="radio"
              name="gender"
              value="female"
              onChange={logEvent}
            /> Female
          </label>

          <select name="country" onChange={logEvent} style={{ marginLeft: "1rem" }}>
            <option value="">Select Country</option>
            <option value="IN">India</option>
            <option value="US">USA</option>
          </select>
        </div>

        <div style={{ marginTop: "1rem" }}>
          <input type="file" onChange={handleFileChange} />
          {fileName && <p>Selected File: {fileName}</p>}
        </div>

        <div
          onMouseEnter={() => {
            setIsHovering(true);
            logEvent({ type: "mouseenter", target: { tagName: "DIV" } });
          }}
          onMouseLeave={() => {
            setIsHovering(false);
            logEvent({ type: "mouseleave", target: { tagName: "DIV" } });
          }}
          style={{
            marginTop: "1rem",
            padding: "1rem",
            border: "1px dashed gray",
            backgroundColor: isHovering ? "#eef" : "#fff"
          }}
        >
          Hover here to trigger mouse events
        </div>

        <div
          onDragOver={(e) => e.preventDefault()}
          onDrop={handleDrop}
          style={{
            marginTop: "1rem",
            padding: "1rem",
            border: "2px dashed green",
            backgroundColor: "#f9fff9"
          }}
        >
          Drag & Drop File Here
        </div>

        <button type="submit" onClick={logEvent} style={{ marginTop: "1rem" }}>
          Submit
        </button>
      </form>

      <h3>📝 Event Log</h3>
      <ul style={{ fontSize: "0.9rem", maxHeight: "300px", overflowY: "auto" }}>
        {log.map((entry, i) => (
          <li key={i}>
            [{entry.time}] <strong>{entry.type}</strong> on {entry.target}
            {entry.value && ` | value: ${entry.value}`}
            {entry.name && ` | name: ${entry.name}`}
            {entry.checked !== null && ` | checked: ${entry.checked}`}
            {entry.key && ` | key: ${entry.key}`}
            {entry.file && ` | file: ${entry.file}`}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Event;
