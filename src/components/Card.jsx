function Card({ title, children, ...rest}){
    return ( 
        <section
        style = {{ border: "1px solid #add", borderRadius: 12, padding: 16, marginTop: 16}}
        {...rest}
        >
            <h3>{title}</h3>
            <div>{children}</div>
        
        </section>
    );
}
export default Card;