import { Container, Reveal, Section, SectionHeader, Text } from '@/design-system/primitives';
import { video } from '../content/site';
import { VideoPlayerMock } from '../mockups';

/** S10 — VideoCard Muse: mídia com play central. */
export function Video() {
  return (
    <Section id="video" labelledBy="video-title">
      <Container>
        <Reveal><SectionHeader id="video-title" title={video.title.text} subtitle={video.sub.text} /></Reveal>
        <Reveal delay={0.08} className="mx-auto mt-12 max-w-240">
          <VideoPlayerMock />
          <Text variant="body-sm" limit="videoCaption" className="mt-4 text-center">{video.caption.text}</Text>
        </Reveal>
      </Container>
    </Section>
  );
}
