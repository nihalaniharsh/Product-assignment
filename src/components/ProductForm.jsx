import React, {useState, useEffect} from "react";

export default function({onSave, editingProduct}){
    const [form, setForm] = useState({name: "", price: "", category: "", stock: "", description: ""});
    const [error, setError] = useState("");

    useEffect(()=>{
        if(editingProduct) setForm(editingProduct);
    
    }, [editingProduct]);

    const handleSubmit =(e) =>{
        e.preventDefault();
        if(!form.name || !form.price || !form.category){
            setError("Name, Price, and Category are required");
          return;
        }
        setError("");
        onSave(form);
        setForm({ name: "", price: "", category: "", stock: "", description: "" });
    }

    return(
        <form className="mb-6 mt-3 p-4 border rounded bg-gray-50" onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4"> 
                <input type="text" placeholder="Name" value={form.name} onChange={e =>setForm({...form, name: e.target.value })} className="p-2 border rounded"/>

                <input type="number" placeholder="Price" value={form.price} onChange={e => setForm({ ...form, price: e.target.value })} className="p-2 border rounded"/>

                <input type="text" placeholder="Category" value={form.category}  onChange={e => setForm({ ...form, category: e.target.value })} className="p-2 border rounded"/>

                <input type="number" placeholder="Stock" value={form.stock} onChange={e => setForm({ ...form, stock: e.target.value })} className="p-2 border rounded"/>

               <input
        type="text"
         placeholder="Description"
         value={form.description}
         onChange={e => setForm({ ...form, description: e.target.value })}
           className="p-2 border rounded"
/>


            </div>
            {error && <p className="text-red-500 mt-2">{error}</p>}
            <button type="submit" className="mt-4 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600">
                {editingProduct ? "Update Product": "Add Product"}
            </button>
        </form>
    )
}