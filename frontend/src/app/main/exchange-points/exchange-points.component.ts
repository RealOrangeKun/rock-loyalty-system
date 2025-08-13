import { Component, OnInit, OnDestroy } from '@angular/core';
import { PointsService } from '../points/points.service';
import { ToastrService } from 'ngx-toastr';
import { Subscription, of, delay, throwError } from 'rxjs';

@Component({
  selector: 'app-exchange-points',
  templateUrl: './exchange-points.component.html',
  styleUrl: './exchange-points.component.css'
})
export class ExchangePointsComponent implements OnInit, OnDestroy {
  points: number;
  exchangeRate: number;
  from: number = 0;
  to: number = 0;
  valid: boolean = false;
  pointsServiceSub: Subscription;
  exhangeServiceSub: Subscription;

  constructor(
    private pointsService: PointsService,
    private toastrService: ToastrService
  ) {}

  ngOnInit(): void {
    // Original API calls - commented out
    // this.pointsServiceSub = this.pointsService.getPoints().subscribe({
    //   next: (points) => {
    //     this.points = points;
    //   }
    // });

    // this.exhangeServiceSub = this.pointsService.getExchangeRate().subscribe({
    //   next: (rate) => {
    //     this.exchangeRate = rate;
    //   }
    // });

    // Dummy data implementation
    this.pointsServiceSub = of(150) // Mock points value
      .pipe(delay(500))
      .subscribe({
        next: (points) => {
          this.points = points;
        }
      });

    this.exhangeServiceSub = of(2) // Mock exchange rate (10 points = 1 currency unit)
      .pipe(delay(300))
      .subscribe({
        next: (rate) => {
          this.exchangeRate = rate;
        }
      });
  }

  ngOnDestroy(): void {
    this.pointsServiceSub.unsubscribe();
    this.exhangeServiceSub.unsubscribe();
  }

  private checkValid() {
    console.log('to', this.to);
    console.log('from', this.from);
    console.log('exchange', this.exchangeRate);

    if (this.to < 1 || this.from % 1 != 0 || this.from > this.points) {
      this.valid = false;
    } else {
      this.valid = true;
    }
  }

  fromTyping() {
    this.to = this.exchangeRate * this.from;
    this.checkValid();
  }

  toTyping() {
    this.from = this.to / this.exchangeRate;
    this.checkValid();
  }

  onSubmit() {
    // Original API call - commented out
    // this.pointsService.createVoucher(this.from).subscribe({
    //   next: () => {
    //     this.toastrService.success('Voucher Created!');
    //   },
    //   error: (error) => {
    //     console.log(error);
    //     this.toastrService.error('Failed to create voucher');
    //   }
    // });

    // Dummy data implementation
    const mockSuccess = true; // Change to false to simulate error
    const mockObservable = mockSuccess 
      ? of({ success: true, voucherId: 'VOUCHER-' + Date.now() })
      : throwError(() => new Error('Failed to create voucher'));

    mockObservable
      .pipe(delay(1000)) // Simulate API delay
      .subscribe({
        next: () => {
          this.toastrService.success('Voucher Created!');
          // Update points after successful voucher creation
          this.points -= this.from;
          this.from = 0;
          this.to = 0;
          this.valid = false;
        },
        error: (error) => {
          console.log(error);
          this.toastrService.error('Failed to create voucher');
        }
      });
  }
}
