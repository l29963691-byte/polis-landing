import { Container, Reveal, SectionHeader } from '@/design-system/primitives';
import { video } from '../content/site';
import { VideoPlayerMock } from '../mockups';

/** VideoCard Muse: título centralizado + mídia 16:9 com play central. */
export function Video() {
  return (
    <section id="video" aria-labelledby="video-title" className="pt-[7.25rem]">
      <Container size="media">
        <Reveal><SectionHeader id="video-title" title={video.title.text} subtitle={video.sub.text} /></Reveal>
        <Reveal delay={0.08} className="mt-10">
          <VideoPlayerMock />
        </Reveal>
      </Container>
    </section>
  );
}
