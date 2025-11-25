// utils/apiClient.js
export class HackerNewsClient {
    constructor(request) {
      this.request = request;
    }
  
    async getTopStories() {
      return this.request.get(`topstories.json`);
    }
  
    async getItem(id) {
      return this.request.get(`item/${id}.json`);
    }
  }
  