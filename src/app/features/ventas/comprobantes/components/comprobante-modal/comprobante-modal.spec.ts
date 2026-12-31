import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ComprobanteModal } from './comprobante-modal';

describe('ComprobanteModal', () => {
  let component: ComprobanteModal;
  let fixture: ComponentFixture<ComprobanteModal>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ComprobanteModal],
    }).compileComponents();

    fixture = TestBed.createComponent(ComprobanteModal);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
