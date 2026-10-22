const swaggerJsdoc = require('swagger-jsdoc');
const swaggerUi = require('swagger-ui-express');

// to define metadata informations that will be shown in swagger UI 
const options = {
    definition: {
    openapi: '3.0.0', // Specification version
    info: {
      title: 'Node.js Express API with Swagger',
      version: '1.0.0',
      description: 'A simple CRUD API documented with Swagger',
    },
    servers: [
      {
        url: 'http://localhost:3000',
        description: 'Development server',
      },
    ],
  },
  // Paths to files containing OpenAPI definitions (JSDoc comments)
  apis: [ './server.js'] 
};

const swaggerSpec = swaggerJsdoc(options);

/*
    - /docs -> the path query where the swagger can be accessed
    - swaggerUi.serve -> middleware Express that prepare static UI assets
      (html,css,js) to show swagger UI page
    - swaggerUi.setup(swaggerSpec) ->  middleware that render the UI page by input 
      data spesification API generated before (swaggerSpec)
*/

function setupSwagger(app){
    app.use('/docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));
}

// to enable ti be used in server.js file or another file needed
module.exports = setupSwagger;