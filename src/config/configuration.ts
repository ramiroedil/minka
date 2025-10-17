import { registerAs } from '@nestjs/config';

export default registerAs('apis', () => ({
  rrhh: {
    apiHost: process.env.RRHH_API_HOST,
    apiKey: process.env.RRHH_API_KEY,
  },
  anotherService: {
    apiHost: process.env.ANOTHER_API_HOST,
    apiKey: process.env.ANOTHER_API_KEY,
  },
}));
