module.exports.runtime = {
  handler: async function ({idConcept}) {
    try {
      this.introspect(`Received Parameters: ${JSON.stringify({idConcept})}`);
      this.introspect(`Runtime Arguments: ${JSON.stringify(this.runtimeArgs)}`);
      const getUrl = this.runtimeArgs["getUrl"];
      if (!getUrl) {
        return "Error: getUrl is not configured.";
      }
      if (!idConcept) {
        return "Error: Missing required parameters. Please provide idConcept.";
      }
      this.introspect(`Attempting to post to generateur api: ${getUrl+idConcept}`);
      const response = await fetch(getUrl+idConcept);
      if (response.ok) {        
        return await response.text();
      } else {
        return `Failed to update document. Status Code: ${response.status}`;
      }
    } catch (e) {
      return `Failed to update document. Error: ${e.message}`;
    }
  }
};