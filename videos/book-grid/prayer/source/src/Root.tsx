import React from 'react';
import {Composition, continueRender, delayRender, staticFile} from 'remotion';
import {Short} from './Video';
import data from './data.json';

const FONTS: [string, string][] = [
  ['ArchivoBlack', 'ArchivoBlack-Regular.ttf'],
  ['ArchivoNarrowBold', 'ArchivoNarrow-Bold.ttf'],
  ['ArchivoNarrowMed', 'ArchivoNarrow-Medium.ttf'],
];

if (typeof document !== 'undefined') {
  const h = delayRender('fonts');
  Promise.all(
    FONTS.map(([name, file]) =>
      new FontFace(name, `url(${staticFile('fonts/' + file)})`).load().then((ff) => {
        (document as any).fonts.add(ff);
      })
    )
  ).then(() => continueRender(h));
}

export const Root: React.FC = () => (
  <>
    <Composition id="A" component={Short} durationInFrames={(data as any).A.total} fps={30} width={1080} height={1920}
      defaultProps={{v: 'A'}} />
    <Composition id="B" component={Short} durationInFrames={(data as any).B.total} fps={30} width={1080} height={1920}
      defaultProps={{v: 'B'}} />
  </>
);
