import {Config} from '@remotion/cli/config';

// "100%" uses every core the process is allowed to use.
Config.setConcurrency('100%');
Config.setOverwriteOutput(true);
