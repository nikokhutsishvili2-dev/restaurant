import { Component, inject, OnInit } from '@angular/core';
import { Musicdata } from '../../services/musicdata';
import { Dish } from '../../dataforms';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-details',
  imports: [],
  templateUrl: './details.html',
  styleUrl: './details.css',
})
export class Details implements OnInit{


  private musicservice = inject(Musicdata);
  private route = inject(ActivatedRoute)
  dish !:Dish

  ngOnInit() {

    const id =Number(this.route.snapshot.paramMap.get('id')) 

    this.musicservice.getProducts().subscribe(data =>{
       this.dish = data.filter(item => item.id === id)[0]
      console.log(  this.dish)
    })

  }

}
