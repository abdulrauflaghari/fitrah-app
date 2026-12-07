import { story } from "@/content/about";

export function StorySection() {
  return (
    <section className="story-section" aria-labelledby="story-heading">
      <div className="story-container">
        <div className="story-card story-cardShow">
          <div className="story-innerBorder story-borderShow" />
          <div className="story-content">
            <h2 id="story-heading" className="story-title story-textShow">
              {story.title}
            </h2>
            <h3 className="story-subtitle story-textShow">{story.subtitle}</h3>
            <p className="story-description story-textShow">{story.description}</p>
          </div>
        </div>
      </div>
    </section>
  );
}