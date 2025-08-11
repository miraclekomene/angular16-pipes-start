import { Pipe, PipeTransform } from "@angular/core";

@Pipe({
    name: "shorten"
})
export class ShortenPipe implements PipeTransform{
    transform(value: any, limit: number) {
        if (value.length > limit) {
        // if (value.length > 10) {
                return value.substring(0, limit) + "...";
            // return value.substring(0, 10) + "...";
        }
        return value;
    }

}