import React, { useState } from 'react'
import Header from '../components/Header'
import Footer from '../components/Footer'
import desertsArr from '../deserts.json'
import Card from '../components/Card'
import Btn from '../components/Btn'


const Gallery = () => {
    
    const ITEMS_PER_PAGE = 8;
    const [arr, setArr] = useState(desertsArr);
    const [currentArr, setCurrentArr] = useState(arr.slice(0, ITEMS_PER_PAGE))
    const [choose, setChoose] = useState("name");
    const [str, setStr] = useState("");
    const [currentPage, setCurrentPage] = useState(1)
    const countOfPages = Math.ceil(arr.length / ITEMS_PER_PAGE);

    const btnsGenerator = () => {
        const btnsArr = [];
        for (let i = 1; i <= countOfPages; i++) {
            btnsArr.push(
                <Btn
                    key={i}
                    number={i}
                    func={() => {
                        setCurrentPage(i);
                        setCurrentArr(arr.slice((i - 1) * ITEMS_PER_PAGE, i * ITEMS_PER_PAGE));
                    }}
                    isClicked={i === currentPage}
                />
            );
        }
        return btnsArr;
    };
    

    const cardsGenerator = (arr) => {
        return arr.map((item, index) => (
            <Card
                key={index}
                image={item.image}
                desert={item.desert}
                ingredients={item.ingredients}
                description={item.description}
                price={item.price}
            />
        ));
    }

    const getFilterArray = () => {

        const newArr = desertsArr.filter((item) => {
            if (choose === "name") {
                return item.desert.toLowerCase().includes(str.toLowerCase());
            }
            if (choose === "price") {
                return parseFloat(item.price.substring(1)) <= parseFloat(str);
            }
            if (choose === "ingredients") {
                return item.ingredients.some(ingredient => ingredient.toLowerCase().includes(str.toLowerCase()));
             
            }
            return false;
        });
        if (newArr.length > 0) {
            return newArr;
        } else {
            alert("No results found");

        }
    }
    const handleSubmit = (e) => {
        e.preventDefault();
        const newArr = getFilterArray();
        if (newArr) {
            setArr(newArr);
            setCurrentPage(1); 
            setCurrentArr(newArr.slice(0, ITEMS_PER_PAGE));
        }
    }

    const handleNext = () => {
        if (currentPage < countOfPages) {
            const newPage = currentPage + 1;
            setCurrentPage(newPage);
            setCurrentArr(arr.slice((newPage - 1) * ITEMS_PER_PAGE, newPage * ITEMS_PER_PAGE));
        }
    };
    
    const handleBack = () => {
        if (currentPage > 1) {
            const newPage = currentPage - 1;
            setCurrentPage(newPage);
            setCurrentArr(arr.slice((newPage - 1) * ITEMS_PER_PAGE, newPage * ITEMS_PER_PAGE));
        }
    };
    

    return (
        <>
            <Header title="Gallery" bg="bg-danger" color="text-dark" />
            <main className='p-4 '>
                <div className="container">
                    <form onSubmit={handleSubmit} className='mx-auto d-flex justify-content-center'>
                        <input
                            onChange={(e) => setStr(e.target.value)}
                            type="text"
                            className='form-control w-25'
                            placeholder='Enter your search'
                        />
                        <select onChange={(e) => setChoose(e.target.value)} className='ms-2'>
                            <option value="name">name</option>
                            <option value="price">price</option>
                            <option value="ingredients">ingredients</option>
                        </select>
                        <button type="submit" className='btn btn-dark ms-2'>Search</button>
                    </form>
                </div>
                <div className="container">
                    <div className="row justify-content-around">
                        {cardsGenerator(currentArr)}
                    </div>
                </div>

                <div className="container mt-2">
                    <div className="d-flex w-50 mx-auto justify-content-around">
                        <button onClick={handleBack} className='btn btn-dark'  disabled={currentPage==1}>back</button>
                        {btnsGenerator()}
                        <button onClick={handleNext} className='btn btn-dark' disabled={currentPage==countOfPages}>next</button>
                    </div>
                </div>
            </main>
            <Footer />
        </>
    )
}

export default Gallery;