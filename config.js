module.exports = {
  "agents": [
    {
      "name": "DataProcessor",
      "eventPattern": "data.process",
      "endpoint": "http://localhost:5001/process"
    },
    {
      "name": "LoggerAgent",
      "eventPattern": "log.info",
      "endpoint": "http://localhost:5002/log"
    },
    {
      "name": "AlertAgent",
      "eventPattern": "alert.critical",
      "endpoint": "http://localhost:5003/alert"
    },
    {
      "name": "DefaultAgent",
      "eventPattern": "default",
      "endpoint": "http://localhost:5004/fallback"
    }
  ],
  "defaultAgent": {
    "name": "DefaultAgent",
    "endpoint": "http://localhost:5004/fallback"
  }
};