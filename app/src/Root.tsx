import React from 'react';
import { Composition, Folder, Still } from 'remotion';
import { ElevatedReelV2 } from './ElevatedReelV2';
import { ElevatedReelV3 } from './ElevatedReelV3';
import { ElevatedReelV4 } from './ElevatedReelV4';
import { ElevatedReelV5 } from './ElevatedReelV5';
import { ReelCover01, Carousel01Slide, HighlightIconCover } from './stills/InstagramGraphics';
import { ReelCover01V3 } from './stills/CoverV3';
import { ReelCover02V5, Carousel02Slide } from './stills/CarouselV5';
import { FPS, DURATION_IN_FRAMES } from './data/timeline';
import { DURATION_IN_FRAMES as V3_DURATION, FPS as V3_FPS } from './data/timelineV3';
import { DURATION_IN_FRAMES_V4, FPS_V4 } from './data/timelineV4';
import { DURATION_IN_FRAMES_V5, FPS_V5 } from './data/timelineV5';

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Folder name="Reels">
        <Composition
          id="ElevatedReelV5"
          component={ElevatedReelV5}
          durationInFrames={DURATION_IN_FRAMES_V5}
          fps={FPS_V5}
          width={1080}
          height={1920}
          defaultProps={{}}
        />
        <Composition
          id="ElevatedRecruitmentReelV4"
          component={ElevatedReelV4}
          durationInFrames={DURATION_IN_FRAMES_V4}
          fps={FPS_V4}
          width={1080}
          height={1920}
          defaultProps={{}}
        />
        <Composition
          id="ElevatedRecruitmentReelV3"
          component={ElevatedReelV3}
          durationInFrames={V3_DURATION}
          fps={V3_FPS}
          width={1080}
          height={1920}
          defaultProps={{}}
        />
        <Composition
          id="ElevatedRecruitmentReelV2"
          component={ElevatedReelV2}
          durationInFrames={DURATION_IN_FRAMES}
          fps={FPS}
          width={1080}
          height={1920}
          defaultProps={{}}
        />
      </Folder>

      <Folder name="Covers-and-Carousels">
        <Still id="ReelCover02V5" component={ReelCover02V5} width={1080} height={1920} />
        <Still id="Carousel02Slide1" component={Carousel02Slide} width={1080} height={1350} defaultProps={{ slideNumber: 1 }} />
        <Still id="Carousel02Slide2" component={Carousel02Slide} width={1080} height={1350} defaultProps={{ slideNumber: 2 }} />
        <Still id="Carousel02Slide3" component={Carousel02Slide} width={1080} height={1350} defaultProps={{ slideNumber: 3 }} />
        <Still id="Carousel02Slide4" component={Carousel02Slide} width={1080} height={1350} defaultProps={{ slideNumber: 4 }} />
        <Still id="Carousel02Slide5" component={Carousel02Slide} width={1080} height={1350} defaultProps={{ slideNumber: 5 }} />
        <Still id="ReelCover01V3" component={ReelCover01V3} width={1080} height={1920} />
        <Still id="ReelCover01" component={ReelCover01} width={1080} height={1920} />
        <Still id="Carousel01Slide1" component={Carousel01Slide} width={1080} height={1350} defaultProps={{ slideNumber: 1 }} />
        <Still id="Carousel01Slide2" component={Carousel01Slide} width={1080} height={1350} defaultProps={{ slideNumber: 2 }} />
        <Still id="Carousel01Slide3" component={Carousel01Slide} width={1080} height={1350} defaultProps={{ slideNumber: 3 }} />
        <Still id="Carousel01Slide4" component={Carousel01Slide} width={1080} height={1350} defaultProps={{ slideNumber: 4 }} />
        <Still id="Carousel01Slide5" component={Carousel01Slide} width={1080} height={1350} defaultProps={{ slideNumber: 5 }} />
      </Folder>

      <Folder name="Story-Highlights">
        <Still id="HighlightTrials"   component={HighlightIconCover} width={1080} height={1080} defaultProps={{ label: 'TRIALS' }} />
        <Still id="HighlightRosters"  component={HighlightIconCover} width={1080} height={1080} defaultProps={{ label: 'ROSTERS' }} />
        <Still id="HighlightCoach"    component={HighlightIconCover} width={1080} height={1080} defaultProps={{ label: 'COACH' }} />
        <Still id="HighlightProof"    component={HighlightIconCover} width={1080} height={1080} defaultProps={{ label: 'PROOF' }} />
        <Still id="HighlightRules"    component={HighlightIconCover} width={1080} height={1080} defaultProps={{ label: 'RULES' }} />
      </Folder>
    </>
  );
};
