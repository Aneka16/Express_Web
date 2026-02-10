const express=require('express');
const app =express();
const port=3000;

app.use(express.json());

const data=[
    {id:1,name:'John',age:38},
    {id:2,name:'Jane',age:25},
    {id:3,name:'Jon',age:16}
];
app.get('/',(req,res)=>{
    res.send('Hello world');
});

app.get('/getdata',(req,res)=>{
    res.json(data);
});

app.post('/savedata',(req,res)=>{
    const newData=req.body;
    data.push(newData);
    res.json({message: 'Data saved successfully',data:newData});
});

//delete data
app.delete('/deletedata/:id',(req,res)=>{
    const id=parseInt(req.params.id);
    const index=data.findIndex(item=>item.id==id);
    if(index!==-1){
        data.splice(index,1);
        res.json({message:'Data deleted successfully'});
    }
    else{
        res.status(404).json({message:'Data not found'});
    }
});

//update data
app.put('/updatedata/:id',(req,res)=>{
    const id=parseInt(req.params.id);
    const updatedData=req.body;
    const index=data.findIndex(item=>item.id==id);
    if(index!=-1){
        data[index]=updatedData;
        res.json({message:'Data updated successfully',data:data[index]});
    }
    else{
        res.status(404).json({message:'Data not found'});
    }
});

app.listen(port,()=>{
    console.log(`Server is running on port ${port}`);
});