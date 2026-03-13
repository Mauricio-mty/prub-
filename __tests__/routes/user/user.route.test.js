const request = require ("supertest");
const app=require("../../../index");
 
const UserService =require( "../../../src/services/userService");
jest.mock('../../../src/services/userService');


describe("Route pruebas",()=>{
      test("Get all user",async()=>{
        const res = await request(app).get("/user");
        expect(res.statusCode).toBe(200);
        expect(Array.isArray(res.body).toBe(true));
      });

      test("post",async()=>{
        const userPrub={
	        nombre:"de prueba",
	        area:"de prueba",
	        tipo:"planta",	
        }


        const res = await UserService.createUser(userPrub);
        
        expect(UserService.createUser).toHaveBeenCalledWith(userPrub);
        expect(res).toHaveProperty('id');
        expect(res).toHaveProperty('nombre');
        expect(res).toHaveProperty('area');
        expect(res).toHaveProperty('tipo');    

    });
          
});



