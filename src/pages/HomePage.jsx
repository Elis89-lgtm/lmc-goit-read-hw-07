import React from "react";
const s = {
  container: {
    minHeight: "calc(100vh - 50px)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  title: {
    fontWeight: 500,
    fontSize: 48,
    textAlign: "center",
  },
};
export default function HomePage() {
  return (
    <>
      <title>Welcome</title>
      <div style={s.container}>
        <h1 style={s.title}>
          Task manager welcome page{""}
          <span role="img" atia-label="Greeting icon"></span>
        </h1>
      </div>
    </>
  );
}
