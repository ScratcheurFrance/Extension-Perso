(function (Scratch) {
  'use strict';

  class AskAIExtension {
    constructor() {
      this._lastResponse = '';
    }

    getInfo() {
      return {
        id: 'askai',
        name: 'Ask AI',
        color1: '#0EA5A5',
        color2: '#0B8484',
        blocks: [
          {
            opcode: 'askAI',
            blockType: Scratch.BlockType.REPORTER,
            text: "demander à l'IA : [PROMPT]",
            arguments: {
              PROMPT: { type: Scratch.ArgumentType.STRING, defaultValue: 'Dis bonjour en une phrase' }
            }
          },
          {
            opcode: 'lastResponse',
            blockType: Scratch.BlockType.REPORTER,
            text: 'dernière réponse'
          }
        ]
      };
    }

    lastResponse() {
      return this._lastResponse;
    }

    async askAI(args) {
      try {
        const url = 'https://text.pollinations.ai/' + encodeURIComponent(args.PROMPT);
        const res = await fetch(url);
        const text = await res.text();
        this._lastResponse = text;
        return text;
      } catch (e) {
        this._lastResponse = 'Erreur : ' + e.message;
        return this._lastResponse;
      }
    }
  }

  Scratch.extensions.register(new AskAIExtension());
})(Scratch);
