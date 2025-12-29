const form=document.querySelector('form')

form.addEventListener('submit',function (e) {
    e.preventDefault();//all defult work is now stop by this function like all enter data send to url
    const height=parseInt(document.getElementById('height').value)
    const weight=parseInt(document.getElementById('weight').value)
    const result=document.querySelector('#result')
    if(height=='' || height<0 ||isNaN(height))
    {
        result.innerHTML="please give a valid height"
    }else if(weight=='' || weight<0 ||isNaN(weight))
    {
        result.innerHTML="please give a valid weight ${weight}"
    }else{
        const bmi=(weight/((height*height)/10000)).toFixed(2);
        result.innerHTML=`<span>${bmi}</span>`
    }
})