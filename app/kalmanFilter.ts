export class KalmanFilter1D {
  position: number = 0;
  covariance: number = 1;

  constructor(private q: number, private r: number) {}

  predict(): void {
    this.covariance += this.q;
  }

  update(measurement: number): void {
    const kalmanGain = this.covariance / (this.covariance + this.r);
    this.position += kalmanGain * (measurement - this.position);
    this.covariance = (1 - kalmanGain) * this.covariance;
  }

  filter(measurement: number): number {
    this.predict();
    this.update(measurement);
    return this.position;
  }
}

export function gaussianNoise(): number {
  let u = 0, v = 0;
  while (u === 0) u = Math.random();
  while (v === 0) v = Math.random();
  return Math.sqrt(-2.0 * Math.log(u)) * Math.cos(2.0 * Math.PI * v);
}