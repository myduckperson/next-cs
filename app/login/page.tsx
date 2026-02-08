export default function Login(){

    async function upDog(){
        "use server"
        console.log("updoggin with an action");
    }

    return(
        <div>
            <form action={upDog}>
                <button  type="submit"> the experiment! </button>
            </form>
        </div>
    )
}