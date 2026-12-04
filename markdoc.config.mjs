import { defineMarkdocConfig, component } from '@astrojs/markdoc/config';

export default defineMarkdocConfig({
  tags: {
    callout: {
      render: component('./src/components/Callout.astro'),
      attributes: {
        title: { type: String },
        tone: { type: String, default: 'success' },
        message: { type: String },
      },
    },
    ctaButton: {
      render: component('./src/components/CtaButton.astro'),
      attributes: {
        text: { type: String },
        url: { type: String },
        style: { type: String, default: 'primary' },
      },
    },
    votePoll: {
      render: component('./src/components/VotePoll.astro'),
      attributes: {
        pollId: { type: String },
        title: { type: String },
        subtitle: { type: String },
        category: { type: String },
        options: { type: String },
      },
    },
  },
});
