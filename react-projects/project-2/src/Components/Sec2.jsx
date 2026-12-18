export default function Sec2({
  firstName,
  setFirstName,
  lastName,
  setLastName,
  email,
  setEmail,
  password,
  setPassword,
}) {
  const submit = (e, d1, d2, d3, d4) => {
    e.preventDefault();
    const hasFirstName = Boolean(d1.value);
    const hasLastName = Boolean(d2.value);
    let dog = [...d3.value].findIndex((letter) => letter === "@");
    const hasEmail = dog !== -1 && Boolean(d3.value[dog + 1]) && Boolean(d3.value[dog - 1]);
    const hasPassword = Boolean(d4.value);
    setFirstName(hasFirstName);
    setLastName(hasLastName);
    setEmail(hasEmail);
    setPassword(hasPassword);
    let isValid = hasFirstName && hasLastName && hasEmail && hasPassword;
    if(!isValid) {
      setFirstName(hasFirstName);
      setLastName(hasLastName);
      setEmail(hasEmail);
      setPassword(hasPassword);
      return;
    }
    [d1.value, d2.value, d3.value, d4.value] = ["", "", "", ""];
  };

  return (
    <div id="Sec2">
      <div id="offer">
        <p>
          <b>Try it free 7 days</b> then $20/mo. thereafter
        </p>
      </div>
      <div id="sign-in">
        <form noValidate onSubmit={(event) =>
              submit(
                event,
                document.getElementById("inp1"),
                document.getElementById("inp2"),
                document.getElementById("inp3"),
                document.getElementById("inp4"),
              )}>
          <input
            type="text"
            id="inp1"
            style={
              firstName
                ? {
                    border: "1px solid #dedede",
                    backgroundImage: "",
                  }
                : {
                    border: "2px solid #ff7979",
                    backgroundImage: 'url("/icon-error.svg")',
                  }
            }
            placeholder="First Name"
            required
          />
          <p
            className="dsp"
            id="dsp1"
            style={{ display: firstName ? "none" : "inline-block" }}
          >
            First Name cannot be empty
          </p>
          <input
            type="text"
            id="inp2"
            style={
              lastName
                ? {
                    border: "1px solid #dedede",
                    backgroundImage: "",
                  }
                : {
                    border: "2px solid #ff7979",
                    backgroundImage: 'url("/icon-error.svg")',
                  }
            }
            placeholder="Last Name"
            required
          />
          <p
            className="dsp"
            id="dsp2"
            style={{ display: lastName ? "none" : "inline-block" }}
          >
            Last Name cannot be empty
          </p>
          <input
            type="email"
            id="inp3"
            style={
              email
                ? {
                    border: "1px solid #dedede",
                    backgroundImage: "",
                  }
                : {
                    border: "2px solid #ff7979",
                    backgroundImage: 'url("/icon-error.svg")',
                  }
            }
            placeholder="Email Address"
            required
          />
          <p
            className="dsp"
            id="dsp3"
            style={{ display: email ? "none" : "inline-block" }}
          >
            Looks like this is not an email
          </p>
          <input
            type="password"
            id="inp4"
            style={
              password
                ? {
                    border: "1px solid #dedede",
                    backgroundImage: "",
                  }
                : {
                    border: "2px solid #ff7979",
                    backgroundImage: 'url("/icon-error.svg")',
                  }
            }
            placeholder="Password"
            required
          />
          <p
            className="dsp"
            id="dsp4"
            style={{ display: password ? "none" : "inline-block" }}
          >
            Password cannot be empty
          </p>
          <button type="submit">CLAIM YOUR FREE TRIAL</button>
        </form>
        <div id="par">
          <p>
            By clicking the button, you are agreeing to our{" "}
            <b>Terms and Services</b>
          </p>
        </div>
      </div>
    </div>
  );
}
