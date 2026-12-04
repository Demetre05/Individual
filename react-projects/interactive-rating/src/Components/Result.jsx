export default function Result({ count }) {
  return (
    <div className="container container2">
      <img src="illustration-thank-you.svg" />
      <p id="cnt">You selected {count} out of 5</p>
      <h1 className="wt" id="tnk">
        Thank you!
      </h1>
      <p>
        We appreciate you taking the time to give a rating. If you ever need
        more support, don't hesitate to get in touch!
      </p>
    </div>
  );
}
