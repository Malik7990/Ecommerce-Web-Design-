#include<iostream>
using namespace std;
void bubble(int arr[], int n){
        for(int i=0;i<n;i++){
        for(int j=0;j<n;j++){
            if(arr[j]>arr[j+1]){
                int temp=arr[j];
               arr[j]=arr[j+1];
                arr[j+1]=temp;
            }
        }
    }
        for(int i=0;i<n;i++){
     cout<<arr[i]<<" ";
}
}
 void insertion(int arr[],int n){
    for(int i=1;i<n;i++){
        int current=arr[i];
        int j=i-1;
        while(arr[j]>current && j>=0){
            arr[j+1]=arr[j];
            j--;
        }
        current=arr[j+1];
    }
       for(int i=0;i<n;i++){
     cout<<arr[i]<<" ";
 }
 }
int main(){
    int n;
    cout<<"Enter the numbersize of array "<<endl;
    cin>>n;
    int arr[n];
    for(int i=0;i<n;i++){
        cout<<"enter the element number "<<i+1<<" of array";
        cin>>arr[i];
    }
     bubble(arr,n);
 
}
