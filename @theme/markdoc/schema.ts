import type { Schema } from '@markdoc/markdoc';

export const tags: Record<string, Schema> = {
  weather: {
    attributes: {
      city: {
        type: 'String',
        required: true,
      },
    },
    render: 'Weather',
    selfClosing: true,
  },
};