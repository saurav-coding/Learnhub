import photo from "./Screenshot 2026-07-23 163920.png";


function collection(){

    return(

        <section className="collection">

            <div className="left">
                <h1>
                    Take a look
                    <br />

                    at our new 
                    <br />

                    summer 
                    <br />

                    collection
                    <br />
                </h1>

                <button>SHOP OUR PRODUCTS </button>
                
                </div> 


                <div className="right">

                    <div className="card">
                        <img src={photo} alt="Chair" />
                        <h3>Barcelona Chair</h3>
                        <p>$500.00 USD</p>
                    </div>


                    <div className="card">
                        <img src="" alt="" />
                        <h3>Hammock Chair</h3>
                        <p>$700.00 USD</p>
                    </div>

                    <div className="card">
                        <img src="" alt="" />
                        <h3>Savanna Chair</h3>
                        <p>$900.00 USD</p>
                    </div>

                    <div className="card">
                        <img src="" alt="" />
                        <h3>Arizonna Stool</h3>
                        <p>$1200.00 USD</p>
                    </div>

                    <div className="card">
                        <img src="" alt="" />
                        <h3>Cambri Chair</h3>
                        <p>$500.00 USD</p>
                    </div>
                </div>
        </section>
    );
}

export default collection;