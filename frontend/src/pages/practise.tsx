export default Practice(){

    let useranme: string = "Bilol";
    const born: number = 5;
    const guess: boolean = true;

    const isLoading: boolean = true;
    const emptyValue: null = null;
    let notAssigned: undefined = undefined;

    let userName: string | null = "Bilol";
    userName = null;

    return(
        <>
            <div>
                {isLoading ? "Loading..." : "Welcome!"}
            </div>
        </>
    )
}