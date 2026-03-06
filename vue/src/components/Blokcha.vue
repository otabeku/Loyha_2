<template>
    <div>
        <div class="card">
            <img class="img" src="../assets/div (2).png" alt="">
            <div class="text">
                <button>Products</button>
                <h1>The Basics about Cryptocurrency</h1>
                <br>
                <p>Lorem ipsum dolor sit ametero irseo, consectetur adipiscing elit. Scelerisque viverra donec diammeo.</p>
                <br>
                <div>
                    <img src="../assets/div (22).svg" alt="">
                    <section>
                        <h2>Alex Turner</h2>
                        <h3>August 2, 2021</h3>
                    </section>
                </div>
            </div>
        </div>
    </div>
</template>
<script>
export default {
    
}
</script>
<style scoped>
    .card{
        width: 380px;
        background-color: #010D50;
        border-radius: 20px;
        
    }
    .card img{
        border-top-left-radius:20px;
        border-top-right-radius:20px;
    }
    .card .text{
        padding: 10px;
        line-height: 30px;
    }
    .card .text button{
        padding: 5px 10px;
        border:none;
        border-radius: 15px;
        color: #fff;
        background-color: #0328EE;
        position: relative;
        top: -30px;
        font-size: 20px;
    }
    .card .text h1{
        font-size: 30px;
    }
    .card .text p{
        font-size: 20px;
        border-bottom: 1px solid #555;
    }
    .card .text div{
        display: flex;
        align-items: center;
        gap: 10px;
    }
    .card .text section h2{
        font-weight: 500;
    }
    .card .text section h3{
        font-weight: 500;
    }
    @media screen and (max-width:430px) {
        .card{
            width: 90%;
        }
        .card .img{
            width: 100%;
        }
    }
</style>