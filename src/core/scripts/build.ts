import { buildLibrary } from '@common/scripts/build';

await buildLibrary({
  tsConfigPath: 'tsconfig.build.json',
});
