export default function About() {
  return (
    <div className="bg-flow">
      <div className="container prose">
        <h1>About MatchVerse</h1>
        <p>MatchVerse is a university Front-End Engineering project built with React, React Router, Context API and Redux Toolkit. It compares your interests with each profile and shows what percentage you have in common.</p>
        <h2>How matching works</h2>
        <p>Percent in common = shared interests ÷ all distinct interests of both people × 100. Example: you share 2 of 3 distinct interests, so you see 67%.</p>
        <h2>Safety tools</h2>
        <p>Every profile has a Report and a Block option. Reporting records a reason and can block the person at the same time. Blocked people vanish from your feed and can be restored from My profile.</p>
        <h2>Limitations</h2>
        <p>There is no backend. Profiles are fictional and generated in the browser, your data lives in this browser&apos;s localStorage, and reports are stored locally rather than sent to moderators. Passwords are hashed in the browser as a demo measure, which is not real authentication.</p>
      </div>
    </div>
  );
}
