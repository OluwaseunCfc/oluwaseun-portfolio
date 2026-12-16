import toolbox from '../data/toolbox';

function Toolbox() {
  const renderToolSet = (isDuplicate = false) =>
    toolbox.map((tool) => {
      const Icon = tool.icon;

      return (
        <span
          className="toolbox-logo-tile"
          key={`${tool.name}${isDuplicate ? '-duplicate' : ''}`}
          role="img"
          aria-label={tool.name}
        >
          <Icon size={34} color={tool.color} aria-hidden="true" />
        </span>
      );
    });

  return (
    <section id="toolbox" className="toolbox-section">
      <div className="text-center mb-5">
        <h2 className="section-heading">Toolbox</h2>
        <p className="section-subheading">
          Here are the technologies and tools I work with to build seamless, responsive and reliable web experiences.
        </p>
      </div>

      <div className="toolbox-marquees">
        <div className="toolbox-marquee" role="group" aria-label="Tools scrolling right to left">
          <div className="toolbox-marquee-track">
            <div className="toolbox-marquee-set">{renderToolSet()}</div>
            <div className="toolbox-marquee-set" aria-hidden="true">
              {renderToolSet(true)}
            </div>
          </div>
        </div>

        <div className="toolbox-marquee toolbox-marquee-reverse" aria-hidden="true">
          <div className="toolbox-marquee-track">
            <div className="toolbox-marquee-set">{renderToolSet()}</div>
            <div className="toolbox-marquee-set" aria-hidden="true">
              {renderToolSet(true)}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Toolbox;