const swaggerJsdoc = require('swagger-jsdoc');
const swaggerUi = require('swagger-ui-express');
const fs = require('fs')
const path = require('path')


const swaggerDocument = JSON.parse(
    fs.readFileSync(path.join(__dirname,'openapi.json'),'utf8')
)
/*
    - /docs -> the path query where the swagger can be accessed
    - swaggerUi.serve -> middleware Express that prepare static UI assets
      (html,css,js) to show swagger UI page
    - swaggerUi.setup(swaggerSpec) ->  middleware that render the UI page by input 
      data spesification API generated before (swaggerSpec)
*/

function setupSwagger(app){
    app.use('/docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));
}

// to enable to be used in server.js file or another file needed
module.exports = setupSwagger;