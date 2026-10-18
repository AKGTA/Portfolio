import './style/About.css';

function BioSentence({ bioText }) {
  // Clean out consecutive tabs/spaces and make \n a clean string keyword
  const cleanedText = bioText
    .replace(/\\n/g, ' BREAK ')
    .replace(/\s+/g, ' ')
    .trim();

  return (
    <>
      {cleanedText.split(' ').map((word, index) => {
        // Safely swap our clean keyword out for a real HTML break tag
        if (word === 'BREAK') {
          return <br key={index} />;
        }

        return (
          <span key={index} className="word-boundary">
            <span className="interactive-word" data-text={word.toUpperCase()}>
              {word}
            </span>
          </span>
        );
      })}
    </>
  );
}



function About() {


  return (
    <section className="about-section">
      <h2 className="about-header"><BioSentence bioText={"About Me"} /></h2>
      <p className="automated-sentence">
        <BioSentence bioText={
            `I am a passionate developer with experience in creating dynamic web
            applications, with a focus on backend development, database and
            algorithm design. \\n \\n
            I enjoy solving complex problems and continuously learning new technologies.
            My goal is to build efficient, scalable, and user-friendly applications that make a positive impact. \\n \\n
            I am always open to collaboration and new opportunities to grow as a developer.
            Feel free to reach out if you want to connect or discuss potential projects!`
        } />
      </p>
    </section>
  );
}

export default About;
