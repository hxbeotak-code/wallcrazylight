void(* resetFunc) (void) = 0;

void resetProg(){
  resetFunc();
}