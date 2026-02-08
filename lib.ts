//stuff to export

import { SignJWT, jwtVerify } from "jose";


const secretKey = "the secrets of the dead lay in their graves";
const secret = new TextEncoder().encode(secretKey);



export async function encrypt(payload : {name: string, password: string}, expires: number){
    return await new SignJWT(payload)
    .setProtectedHeader({alg: "HS256"})
    .setExpirationTime(expires)
    .sign(secret);

}

export async function decrypt(jwt: string){
    return await jwtVerify(jwt, secret)
}

export async function login() {

    //get login data

    // check database whether user exists with the right credentials

    // make a jwt token

    //store it in cookies
}