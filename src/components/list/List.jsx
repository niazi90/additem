
import Item from '../item/Item';

const List = ({arr}) => {
     //const list=['item1','item2','item3','item4'];
 let item=arr.map((v,index)=>{
    return <Item  key={index} title={v}/>
 })
    return (
    <div>
      {item}
    </div>
  )
}

export default List
